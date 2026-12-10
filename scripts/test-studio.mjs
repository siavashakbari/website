import assert from "node:assert/strict";
import { test } from "node:test";
import { registerHooks } from "node:module";
import { readFile } from "node:fs/promises";

registerHooks({
  resolve(specifier, context, next) {
    if (
      context.parentURL?.includes("/src/lib/") &&
      /^\.\/project-management-(model|validation)$/.test(specifier)
    ) {
      return next(specifier + ".ts", context);
    }
    return next(specifier, context);
  },
});
const { cents, decimal, financeTotals, localDay, nextAction, nextWeekday, utcReminderSchedule } =
  await import("../src/lib/project-management-model.ts");
const { amount, date, webLink } = await import("../src/lib/project-management-validation.ts");

test(
  "Resources search crosses fields and Telegram confirmation saves only once",
  {
    skip: !process.env.STUDIO_TEST_PGLITE,
  },
  async () => {
    const { PGlite } = await import(process.env.STUDIO_TEST_PGLITE);
    const db = new PGlite();
    try {
      await db.exec(
        "create role anon; create role authenticated; create role service_role bypassrls;",
      );
      await db.exec(
        await readFile(
          new URL("../supabase/migrations/20261210000400_vault_resources.sql", import.meta.url),
          "utf8",
        ),
      );
      await db.exec("set role authenticated");
      await assert.rejects(db.query("select * from public.vault_resources"), /permission denied/);
      await assert.rejects(
        db.query("select * from public.vault_search_resources('',0,24)"),
        /permission denied/,
      );
      await db.exec("set role service_role");
      const scalar = async (sql, params = []) =>
        Object.values((await db.query(sql, params)).rows[0])[0];
      assert.equal(
        await scalar("select public.vault_start_resource_prompt('123','name',10)"),
        true,
      );
      assert.equal(
        await scalar("select public.vault_start_resource_prompt('123','search',9)"),
        false,
      );
      const draftId = await scalar(
        "select id from public.vault_resource_telegram_sessions where chat_id = '123'",
      );
      assert.equal(
        await scalar("select public.vault_confirm_resource('123',$1)", [draftId]),
        false,
      );
      await db.exec(`update public.vault_resource_telegram_sessions
      set stage = 'preview', name = 'Example reel', url = 'https://example.com/reel',
      description = 'A long note about using natural light. 100% useful', tags = array['Short films', 'Reference']
      where chat_id = '123'`);
      assert.equal(
        await scalar("select public.vault_confirm_resource('456',$1)", [draftId]),
        false,
      );
      assert.equal(await scalar("select public.vault_confirm_resource('123',$1)", [draftId]), true);
      assert.equal(
        await scalar("select public.vault_confirm_resource('123',$1)", [draftId]),
        false,
      );
      assert.equal(
        await scalar("select url from public.vault_search_resources('NATURAL films 100%',0,24)"),
        "https://example.com/reel",
      );
      const resourceId = await scalar(
        "select id from public.vault_search_resources('example reel',0,24)",
      );
      await db.query("update public.vault_resources set description = 'New notes' where id = $1", [
        resourceId,
      ]);
      assert.equal(
        await scalar("select count(*)::int from public.vault_search_resources('natural',0,24)"),
        0,
      );
      assert.equal(
        await scalar("select count(*)::int from public.vault_search_resources('NEW',0,24)"),
        1,
      );
      await db.query("delete from public.vault_resources where id = $1", [resourceId]);
      assert.equal(
        await scalar("select count(*)::int from public.vault_search_resources('',0,24)"),
        0,
      );
    } finally {
      await db.close();
    }
  },
);

test("Project Management money stays exact and currencies remain separate", () => {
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

test("Project Management validates dates and link schemes, and schedules Tehran in UTC", () => {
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

test("next action honors the pin and ranks available tasks within the project", () => {
  const project = { id: "project-a", next_action: "" };
  const tasks = [
    {
      project_id: "project-b",
      name: "Other",
      status: "open",
      due_date: "2026-12-04",
      priority: "high",
    },
    {
      project_id: "project-a",
      name: "Waiting",
      status: "waiting",
      due_date: "2026-12-04",
      priority: "high",
    },
    {
      project_id: "project-a",
      name: "Closed",
      status: "completed",
      due_date: "2026-12-05",
      priority: "high",
    },
    {
      project_id: "project-a",
      name: "Low priority",
      status: "open",
      due_date: "2026-12-10",
      priority: "low",
    },
    {
      project_id: "project-a",
      name: "Urgent",
      status: "open",
      due_date: "2026-12-10",
      priority: "high",
    },
    {
      project_id: "project-a",
      name: "Later",
      status: "open",
      due_date: "2026-12-11",
      priority: "high",
    },
  ];
  assert.equal(nextAction(project, tasks), "Urgent");
  assert.equal(nextAction({ ...project, next_action: "Pinned" }, tasks), "Pinned");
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
        "20261208000100_studio",
        "20261208000200_studio_capture",
        "20261208000300_studio_invoice_archive",
        "20261208000400_studio_tasks",
        "20261210000100_studio_client_requests",
        "20261210000200_studio_flow",
        "20261210000300_studio_flow_descriptions",
      ]) {
        await target.exec(
          await readFile(
            new URL("../supabase/migrations/" + name + ".sql", import.meta.url),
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
      await assert.rejects(() => db.query("select * from studio_tasks"), /permission denied/);
      await assert.rejects(
        () =>
          db.query(
            "select studio_create_task(gen_random_uuid(),'Test','',null,'medium','open','{}',null)",
          ),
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
      const [{ id: taskCapture }] = (
        await db.query("insert into studio_inbox(body) values ('Project research') returning id")
      ).rows;
      const createSql = "select studio_create_task($1,$2,$3,$4,$5,$6,$7,$8) as id";
      const taskInput = [
        project,
        "Research",
        "",
        "2026-12-10",
        "high",
        "waiting",
        ["Collect files", "Review files"],
        taskCapture,
      ];
      const [{ id: task }] = (await db.query(createSql, taskInput)).rows;
      const taskRows = (
        await db.query(
          "select id, name, note, status, priority, due_date::text from studio_tasks where id=$1 or parent_id=$1 order by position",
          [task],
        )
      ).rows;
      assert.deepEqual(
        taskRows.map((row) => row.name),
        ["Research", "Collect files", "Review files"],
      );
      assert.equal(taskRows[0].note, "Project research");
      assert.equal(taskRows[0].status, "waiting");
      assert.equal(taskRows[0].due_date, "2026-12-10");
      await assert.rejects(() => db.query(createSql, taskInput), /studio_task_capture_processed/);
      assert.ok(
        (await db.query("select processed_at from studio_inbox where id=$1", [taskCapture])).rows[0]
          .processed_at,
      );
      const [{ id: invalidCapture }] = (
        await db.query("insert into studio_inbox(body) values ('Keep this capture') returning id")
      ).rows;
      await assert.rejects(
        () => db.query(createSql, [...taskInput.slice(0, 6), ["   "], invalidCapture]),
        /check constraint/,
      );
      assert.equal(
        (await db.query("select processed_at from studio_inbox where id=$1", [invalidCapture]))
          .rows[0].processed_at,
        null,
      );
      assert.equal(
        (await db.query("select count(*)::int as count from studio_tasks")).rows[0].count,
        3,
      );
      await db.query("update studio_tasks set status='completed' where id=$1", [taskRows[1].id]);
      assert.equal(
        (await db.query("select status from studio_tasks where id=$1", [task])).rows[0].status,
        "waiting",
      );
      const requestSql =
        "select studio_create_client_request($1,'Send logo','SVG preferred',null,'medium','waiting','{}',null) as id";
      await db.exec("reset role; set role authenticated");
      await assert.rejects(() => db.query(requestSql, [project]), /permission denied/);
      await db.exec("reset role; set role service_role");
      const [{ id: request }] = (await db.query(requestSql, [project])).rows;
      assert.deepEqual(
        (
          await db.query(
            "update studio_tasks set status = 'completed' where id = $1 returning kind,status",
            [request],
          )
        ).rows,
        [{ kind: "client_request", status: "completed" }],
      );
      await db.query("update studio_projects set status='Archived' where id=$1", [project]);
      await assert.rejects(
        () => db.query(createSql, [...taskInput.slice(0, 7), null]),
        /studio_task_project_unavailable/,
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
      await db.query("update studio_projects set status='In progress' where id=$1", [project]);
      const [{ id: note }] = (
        await db.query(
          "select studio_add_described_node($1,null,'note','Layout','high',null,$2) as id",
          [project, "Reference layout with wider margins"],
        )
      ).rows;
      const [{ id: child }] = (
        await db.query(
          "select studio_add_described_node($1,$2,'task','Review layout','medium',null,$3) as id",
          [project, "entry:" + note, "Review typography before handoff"],
        )
      ).rows;
      assert.equal(
        (await db.query("select body from studio_entries where id=$1", [note])).rows[0].body,
        "Reference layout with wider margins",
      );
      assert.equal(
        (await db.query("select note from studio_tasks where id=$1", [child])).rows[0].note,
        "Review typography before handoff",
      );
      await assert.rejects(
        () =>
          db.query("select studio_connect_node($1,$2,$3,'low')", [
            project,
            "entry:" + note,
            "task:" + child,
          ]),
        /studio_flow_cycle/,
      );
      const [{ id: converted }] = (
        await db.query("select id from studio_entry_to_task($1,$2)", [project, note])
      ).rows;
      const nodeFor = async (id) =>
        (
          await db.query("select parent_id from studio_flow_nodes where project_id=$1 and id=$2", [
            project,
            id,
          ])
        ).rows[0];
      assert.deepEqual(await nodeFor("task:" + child), { parent_id: "task:" + converted });
      await db.query("delete from studio_tasks where id=$1", [converted]);
      assert.deepEqual(await nodeFor("task:" + child), { parent_id: null });
      await db.query("select studio_remove_client($1)", [client]);
      assert.equal((await db.query("select id from studio_flow_nodes")).rows.length, 0);
      assert.equal((await db.query("select id from studio_projects")).rows.length, 0);
      assert.equal(
        (await db.query("select data from studio_invoice_archive")).rows[0].data.invoices[0].id,
        "inv-1",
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
