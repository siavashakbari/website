import assert from "node:assert/strict";
import { test } from "node:test";
import { registerHooks } from "node:module";
import { readFile } from "node:fs/promises";

registerHooks({
  resolve(specifier, context, next) {
    if (
      context.parentURL?.includes("/src/lib/") &&
      /^\.\/studio-(model|validation)$/.test(specifier)
    ) {
      return next(specifier + ".ts", context);
    }
    return next(specifier, context);
  },
});
const { cents, decimal, financeTotals, localDay, nextAction, nextWeekday, utcReminderSchedule } =
  await import("../src/lib/studio-model.ts");
const { amount, date, webLink } = await import("../src/lib/studio-validation.ts");
const { completeTududiTask, normalizeTask, tududi } = await import("../src/lib/tududi.server.ts");

test("Studio money stays exact and currencies remain separate", () => {
  assert.equal(decimal(cents("9999999999999999.99") + 1n), "10000000000000000.00");
  assert.equal(decimal(cents("-0.09")), "-0.09");
  const row = (currency, kind, amount, status = "Recorded") => ({ currency, kind, amount, status });
  assert.deepEqual(
    financeTotals([
      row("IRR", "income", "100.20"),
      row("TOMAN", "income", "50"),
      row("IRR", "expense", "0.25"),
      row("IRR", "income", "99", "Cancelled"),
      row("IRR", "income", "12", "Expected"),
    ]),
    [
      { currency: "IRR", income: "100.20", expense: "0.25", expected: "12.00", net: "99.95" },
      { currency: "TOMAN", income: "50.00", expense: "0.00", expected: "0.00", net: "50.00" },
    ],
  );
  assert.throws(() => amount("1e5", true));
  assert.throws(() => amount("0.00", true));
});

test("Studio validates dates and link schemes, and schedules Tehran in UTC", () => {
  assert.throws(() => date("2026-02-30", true));
  assert.throws(() => webLink("javascript:alert(1)"));
  assert.equal(date("2028-02-29", true), "2028-02-29");
  const now = new Date("2026-12-08T22:10:00Z");
  assert.equal(localDay("Asia/Tehran", now), "2026-12-09");
  assert.equal(nextWeekday("2026-12-08", "Thursday"), "2026-12-10");
  assert.equal(nextWeekday("2026-12-10", "Thursday"), null);
  assert.equal(
    utcReminderSchedule({ timezone: "Asia/Tehran", reminder_hour: 9 }, now),
    "30 5 * * *",
  );
  assert.equal(
    utcReminderSchedule({ timezone: "America/New_York", reminder_hour: 22 }, now),
    "0 3 * * *",
  );
});

test("next action honors the pin, excludes blocked and closed tasks, and stays in its project", () => {
  const project = { tududi_project_id: 27, next_action: "" };
  const tasks = [
    { project_id: 28, name: "Other", status: 0, due_date: "2026-12-04", priority: 2 },
    {
      project_id: 27,
      name: "Blocked",
      status: 0,
      due_date: "2026-12-04",
      priority: 2,
      is_blocked: true,
    },
    { project_id: 27, name: "Closed", status: 2, due_date: "2026-12-05", priority: 2 },
    { project_id: 27, name: "Urgent", status: 0, due_date: "2026-12-10", priority: 2 },
    { project_id: 27, name: "Later", status: 0, due_date: "2026-12-11", priority: 2 },
  ];
  assert.equal(nextAction(project, tasks), "Urgent");
  assert.equal(nextAction({ ...project, next_action: "Pinned" }, tasks), "Pinned");
});

test("Tududi adapter uses the pinned version's URL, method, credentials, and status", async () => {
  const originalUrl = process.env.TUDUDI_URL,
    originalToken = process.env.TUDUDI_API_TOKEN;
  process.env.TUDUDI_URL = "https://tasks.example.invalid";
  process.env.TUDUDI_API_TOKEN = "test-key";
  try {
    const payload = await tududi("/task/sample", "PATCH", { status: 2 }, async (url, init) => {
      assert.equal(url.pathname, "/api/v1/task/sample");
      assert.equal(init.method, "PATCH");
      assert.equal(init.redirect, "error");
      assert.equal(init.headers.authorization, "Bearer test-key");
      assert.deepEqual(JSON.parse(init.body), { status: 2 });
      return Response.json({ uid: "sample", project_id: 3, name: "Done", status: 2 });
    });
    assert.equal((await completeTududiTask(normalizeTask(payload))).status, 2);
    assert.throws(() => normalizeTask({ name: "bad", project_id: null }));
  } finally {
    if (originalUrl === undefined) delete process.env.TUDUDI_URL;
    else process.env.TUDUDI_URL = originalUrl;
    if (originalToken === undefined) delete process.env.TUDUDI_API_TOKEN;
    else process.env.TUDUDI_API_TOKEN = originalToken;
  }
});

test(
  "Studio migration enforces authorization, establishes decimal precision, and restores an invoice fixture",
  {
    skip: !process.env.STUDIO_TEST_PGLITE,
  },
  async () => {
    const { PGlite } = await import(process.env.STUDIO_TEST_PGLITE);
    const db = new PGlite();
    const apply = async (target) => {
      await target.exec(
        "create role anon; create role authenticated; create role service_role bypassrls;",
      );
      for (const name of [
        "000100_studio",
        "000200_studio_capture",
        "000300_studio_invoice_archive",
      ]) {
        await target.exec(
          await readFile(
            new URL("../supabase/migrations/20261208" + name + ".sql", import.meta.url),
            "utf8",
          ),
        );
      }
    };
    try {
      await apply(db);
      await db.exec("set role authenticated");
      await assert.rejects(() => db.query("select * from studio_projects"), /permission denied/);
      await assert.rejects(
        () => db.query("select studio_confirm_payment(gen_random_uuid())"),
        /permission denied/,
      );
      await db.exec("reset role; set role service_role");
      const [{ id: client }] = (
        await db.query("insert into studio_clients(name) values ('Fixture') returning id")
      ).rows;
      const [{ id: project }] = (
        await db.query(
          "insert into studio_projects(client_id,name,project_type,status,priority,start_date,currency) values ($1,'Project','Design','Planned','high','2026-12-08','TOMAN') returning id",
          [client],
        )
      ).rows;
      const [{ id: capture }] = (
        await db.query("insert into studio_inbox(body) values ('Reference') returning id")
      ).rows;
      assert.ok(
        (await db.query("select studio_capture_note($1,$2) as converted", [capture, project]))
          .rows[0].converted,
      );
      assert.equal(
        (await db.query("select studio_capture_note($1,$2) as converted", [capture, project]))
          .rows[0].converted,
        null,
      );
      const payment = {
        project_id: project,
        kind: "income",
        amount: "1234567890123456.78",
        currency: "TOMAN",
        date: "2026-12-08",
        description: "",
      };
      const [{ id: confirmation }] = (
        await db.query("insert into studio_telegram_pending(payload) values ($1) returning id", [
          payment,
        ])
      ).rows;
      assert.equal(
        (await db.query("select studio_confirm_payment($1) as accepted", [confirmation])).rows[0]
          .accepted,
        true,
      );
      assert.equal(
        (await db.query("select studio_confirm_payment($1) as accepted", [confirmation])).rows[0]
          .accepted,
        false,
      );
      assert.equal(
        (await db.query("select amount::text as amount from studio_transactions")).rows[0].amount,
        payment.amount,
      );
      const transaction = (await db.query("select id from studio_transactions")).rows[0];
      const [{ id: undo }] = (
        await db.query("insert into studio_telegram_pending(payload) values ($1) returning id", [
          { undo_id: transaction.id },
        ])
      ).rows;
      assert.equal(
        (await db.query("select studio_confirm_payment($1) as accepted", [undo])).rows[0].accepted,
        true,
      );
      assert.equal(
        (await db.query("select status from studio_transactions")).rows[0].status,
        "Cancelled",
      );
      assert.equal(
        (await db.query("select studio_take_rate_limit('test',1) as accepted")).rows[0].accepted,
        true,
      );
      assert.equal(
        (await db.query("select studio_take_rate_limit('test',1) as accepted")).rows[0].accepted,
        false,
      );
      assert.ok((await db.query("select id from studio_activity")).rows.length >= 5);
      const original = {
        invoices: [
          {
            id: "inv-1",
            invoiceNumber: "007",
            advancePayment: 150,
            items: [{ id: "line", rate: 500, quantity: 3 }],
          },
        ],
        savedCards: [],
        defaultPreset: null,
      };
      await db.query("insert into studio_invoice_archive values (1, 7, $1)", [original]);
      const backup = JSON.parse(
        JSON.stringify(
          (await db.query("select revision,data from studio_invoice_archive")).rows[0],
        ),
      );
      const restore = new PGlite();
      try {
        await apply(restore);
        await restore.query("insert into studio_invoice_archive values (1, $1, $2)", [
          backup.revision,
          backup.data,
        ]);
        assert.deepEqual(
          (await restore.query("select revision,data from studio_invoice_archive")).rows[0],
          backup,
        );
      } finally {
        await restore.close();
      }
    } finally {
      await db.close();
    }
  },
);
