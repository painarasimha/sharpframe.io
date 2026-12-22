import { expect, test } from "@playwright/test";

import {
  checkClientAnonymity,
  checkScreenshotsBlurred,
  findFillIns,
  findPrices,
  isIgnored,
  unverifiedMetrics,
} from "../../src/lib/truth-guard";

/** One test per rule in docs/PLAN.md T0.4, plus the opt-out. */

test.describe("rule: no [FILL IN] reaches production", () => {
  test("reports the line and the text", () => {
    const found = findFillIns(
      "content/site.ts",
      'const a = 1;\nconst email = "[FILL IN: email]";\n',
    );
    expect(found).toHaveLength(1);
    expect(found[0].line).toBe(2);
    expect(found[0].rule).toBe("no-fill-in");
    expect(found[0].message).toContain("[FILL IN: email]");
  });

  test("catches a placeholder whose closing bracket is on the next line", () => {
    expect(findFillIns("a.ts", "x = `[FILL IN:\nsomething]`")).toHaveLength(1);
  });

  test("passes a file with no placeholder", () => {
    expect(findFillIns("a.ts", "const email = 'hello@example.com';")).toEqual(
      [],
    );
  });
});

test.describe("rule: no prices outside /local", () => {
  test("catches rupees, dollars and monthly amounts", () => {
    const source = "₹40,000\n$6,000\n$2,500/mo\n₹1.75 lakh\n₹76 lakh";
    const found = findPrices("content/pages/services.ts", source);
    expect(found).toHaveLength(5);
    expect(found[0].rule).toBe("no-prices-outside-local");
  });

  test("allows prices under /local", () => {
    expect(findPrices("src/app/local/page.tsx", "₹40,000")).toEqual([]);
    expect(findPrices("content/local.ts", "₹90,000")).toEqual([]);
  });

  test("ignores a price written inside a comment", () => {
    expect(findPrices("a.ts", "// the Book lists ₹40,000 here")).toEqual([]);
  });

  test("does not fire on a bare number or a year", () => {
    expect(
      findPrices("a.ts", "200 to 250 cars\n2026\n15 working days"),
    ).toEqual([]);
  });
});

test.describe("rule: clients stay anonymous", () => {
  const base = { file: "x.mdx" };

  test("fails a published study that names a client without permission", () => {
    const found = checkClientAnonymity({
      ...base,
      frontmatter: {
        status: "published",
        clientName: "Acme Rentals",
        permissionToName: false,
      },
    });
    expect(found).toHaveLength(1);
    expect(found[0].rule).toBe("client-anonymous");
    expect(found[0].message).toContain("Acme Rentals");
  });

  test("allows a name when permission is recorded", () => {
    expect(
      checkClientAnonymity({
        ...base,
        frontmatter: {
          status: "published",
          clientName: "Acme Rentals",
          permissionToName: true,
        },
      }),
    ).toEqual([]);
  });

  test("allows an anonymous published study", () => {
    expect(
      checkClientAnonymity({
        ...base,
        frontmatter: {
          status: "published",
          clientLabel: "A rental business in coastal Karnataka",
        },
      }),
    ).toEqual([]);
  });

  test("does not fire on a draft", () => {
    expect(
      checkClientAnonymity({
        ...base,
        frontmatter: {
          status: "draft",
          clientName: "Acme",
          permissionToName: false,
        },
      }),
    ).toEqual([]);
  });
});

test.describe("rule: screenshots are blurred", () => {
  test("fails one that is not", () => {
    const found = checkScreenshotsBlurred({
      file: "x.mdx",
      frontmatter: {
        screenshots: [
          { src: "a.png", alt: "a", blurred: true },
          { src: "b.png", alt: "b", blurred: false },
        ],
      },
    });
    expect(found).toHaveLength(1);
    expect(found[0].message).toContain("screenshots[1]");
  });

  test("fails one where blurred is simply missing", () => {
    expect(
      checkScreenshotsBlurred({
        file: "x.mdx",
        frontmatter: { screenshots: [{ src: "a.png" }] },
      }),
    ).toHaveLength(1);
  });

  test("passes when there are none", () => {
    expect(checkScreenshotsBlurred({ file: "x.mdx", frontmatter: {} })).toEqual(
      [],
    );
  });
});

test.describe("rule: unverified metrics are never rendered", () => {
  test("names the ones that will be dropped", () => {
    const dropped = unverifiedMetrics({
      file: "x.mdx",
      frontmatter: {
        metrics: [
          { label: "Time to find a record", verified: true },
          { label: "Bookings a day", verified: false },
          { label: "Errors a week" },
        ],
      },
    });
    expect(dropped).toEqual(["Bookings a day", "Errors a week"]);
  });
});

test.describe("the opt-out marker", () => {
  test("excuses a machinery file", () => {
    expect(
      isIgnored("src/lib/truth-guard.ts", "// truth-guard:ignore-file"),
    ).toBe(true);
  });

  test("never excuses a file in content/", () => {
    expect(isIgnored("content/site.ts", "// truth-guard:ignore-file")).toBe(
      false,
    );
  });

  test("leaves an ordinary file alone", () => {
    expect(isIgnored("src/app/page.tsx", "nothing here")).toBe(false);
  });
});
