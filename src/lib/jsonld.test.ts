import assert from "node:assert/strict";
import { test } from "node:test";
import { PACKAGE_TIERS } from "./pricing";
import { PROCESS_TIMELINE } from "./process";
import {
  buildBreadcrumbJsonLd,
  buildCollectionPageJsonLd,
  buildFaqJsonLd,
  buildHowToJsonLd,
  buildOfferCatalogJsonLd,
  buildOrganizationJsonLd,
  buildWebsiteJsonLd,
  serializeJsonLd,
} from "./jsonld";

test("serializeJsonLd mengamankan karakter < agar tidak memutus tag script", () => {
  const out = serializeJsonLd({ name: "</script><script>alert(1)</script>" });
  assert.equal(out.includes("</script>"), false);
  assert.equal(out.includes("\\u003c/script>"), true);
  assert.deepEqual(JSON.parse(out), {
    name: "</script><script>alert(1)</script>",
  });
});

test("buildOrganizationJsonLd dan buildWebsiteJsonLd valid dengan domain kustom", () => {
  const domain = "https://andalan-tech.msytc.my.id";
  const org = buildOrganizationJsonLd(domain);
  const web = buildWebsiteJsonLd(domain);

  assert.equal(org["@type"], "ProfessionalService");
  assert.equal(org.url, domain);
  assert.equal(org.logo, `${domain}/logotext.png`);
  assert.equal(web["@type"], "WebSite");
  assert.equal(web.url, domain);
});

test("buildBreadcrumbJsonLd membentuk urutan posisi 1..N dengan URL absolut", () => {
  const bc = buildBreadcrumbJsonLd(
    [
      { name: "Beranda", path: "/" },
      { name: "Paket", path: "/paket" },
    ],
    "https://andalan-tech.msytc.my.id"
  );
  const list = bc.itemListElement as Array<Record<string, unknown>>;
  assert.equal(list.length, 2);
  assert.equal(list[0].position, 1);
  assert.equal(list[0].item, "https://andalan-tech.msytc.my.id/");
  assert.equal(list[1].position, 2);
  assert.equal(list[1].item, "https://andalan-tech.msytc.my.id/paket");
});

test("buildFaqJsonLd, OfferCatalog, HowTo, dan CollectionPage menghasilkan struktur Schema.org benar", () => {
  const faq = buildFaqJsonLd([
    { question: "Berapa lama?", answer: "3-14 hari kerja." },
  ]);
  assert.equal(faq["@type"], "FAQPage");
  assert.equal((faq.mainEntity as unknown[]).length, 1);

  const offers = buildOfferCatalogJsonLd(PACKAGE_TIERS);
  const catalog = offers.hasOfferCatalog as { itemListElement: unknown[] };
  assert.equal(catalog.itemListElement.length, PACKAGE_TIERS.length);

  const howTo = buildHowToJsonLd(PROCESS_TIMELINE);
  assert.equal((howTo.step as unknown[]).length, PROCESS_TIMELINE.length);

  const col = buildCollectionPageJsonLd({
    path: "/demo",
    name: "Demo Website",
    description: "62 contoh website UMKM",
    numberOfItems: 62,
  });
  assert.equal(col["@type"], "CollectionPage");
});
