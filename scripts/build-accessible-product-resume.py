#!/usr/bin/env python3
"""Build the primary one-page résumé as a semantic, tagged PDF via Chromium."""

from pathlib import Path
from shutil import copyfile
import argparse
import os
import subprocess
import tempfile


ROOT = Path(__file__).resolve().parents[1]
CHROME = Path(
    os.environ.get(
        "PORTFOLIO_CHROME_BIN",
        "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
    )
)
FILENAMES = {
    "portfolio": "Hillary_Esposito_Portfolio_Resume.pdf",
    "healthcare": "Hillary_Esposito_Healthcare_Product_Service_Designer_Resume.pdf",
}


HTML = """<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <meta name="description" content="UX design and research résumé for healthcare and internal tools." />
  <title>Hillary Esposito - UX Designer and Researcher Resume</title>
  <style>
    /* Every size is 12pt or larger and the résumé is one page (Hillary, 2026-11-10). At 12pt the full
       content runs to about 1.8 pages, so the one-page version drops the skills list, the Knowunity
       and Mobbin entries and a few secondary bullets; the full text is in git history
       (commit 07acffb and earlier). */
    @page { size: Letter; margin: 0.3in 0.5in 0.25in; }
    * { box-sizing: border-box; }
    html { color: #17251f; background: #fff; font-family: Arial, Helvetica, sans-serif; font-size: 12pt; line-height: 1.18; }
    body { margin: 0; }
    header { text-align: center; margin-bottom: 0.08in; }
    h1 { margin: 0; font-size: 28pt; line-height: 1.05; letter-spacing: 0.01em; }
    .role { margin: 0.05in 0 0.03in; color: #285943; font-size: 12pt; font-weight: 700; letter-spacing: 0.02em; text-transform: uppercase; line-height: 1.3; }
    address { color: #40544b; font-style: normal; font-size: 12pt; line-height: 1.4; }
    a { color: #285943; text-decoration: underline; text-decoration-thickness: 1px; text-underline-offset: 2px; }
    main { display: block; }
    section { break-inside: auto; }
    h2 { margin: 0.085in 0 0.025in; padding-top: 0.03in; color: #285943; font-size: 14pt; line-height: 1.15; letter-spacing: 0.03em; text-transform: uppercase; border-top: 1px solid #b9c6bf; break-after: avoid; }
    h3 { margin: 0.05in 0 0; font-size: 12.5pt; line-height: 1.2; break-after: avoid; }
    p { margin: 0.02in 0; }
    .meta { color: #4a5b53; font-style: italic; font-size: 12pt; }
    ul { margin: 0.03in 0 0.05in; padding-left: 0.22in; }
    li { margin: 0.018in 0; padding-left: 0.01in; break-inside: avoid; }
    .skills p { margin: 0.03in 0; }
    .education { font-size: 12pt; }
    footer { margin-top: 0.12in; padding-top: 0.08in; border-top: 1px solid #b9c6bf; color: #40544b; font-size: 12pt; display: flex; justify-content: space-between; }
  </style>
</head>
<body>
  <header>
    <h1>Hillary Esposito</h1>
    <p class="role">UX Designer &amp; Researcher · Healthcare and Internal Tools</p>
    <address>
      New York City ·
      <a href="mailto:espositohillary@gmail.com">espositohillary@gmail.com</a> ·
      <a href="https://www.hillaryesposito.com">www.hillaryesposito.com</a> ·
      <a href="https://www.linkedin.com/in/hillaryesposito">linkedin.com/in/hillaryesposito</a>
    </address>
  </header>

  <main>
    <section aria-labelledby="summary-heading">
      <h2 id="summary-heading">Professional summary</h2>
      <p>Six years in cancer center operations and 13+ years in the Army. At Memorial Sloan Kettering, I traced a paper filing process across four departments and proposed direct filing for patient messages. Bilingual in English and Spanish.</p>
    </section>

    <section aria-labelledby="healthcare-heading">
      <h2 id="healthcare-heading">Healthcare systems and workflow experience</h2>
      <article aria-labelledby="trainer-role">
        <h3 id="trainer-role">Training Facilitator (retitled Trainer I Specialist) · Memorial Sloan Kettering Cancer Center</h3>
        <p class="meta">New York, NY · January 2022–July 2024</p>
        <ul>
          <li>Rebuilt the learning tracks for administrative onboarding across Epic (before its 2025 launch), HIPAA, compliance, and role-specific workflows for a 21,000+ person organization.</li>
        </ul>
      </article>
      <article aria-labelledby="coordinator-role">
        <h3 id="coordinator-role">Office Coordinator → Administrative Assistant · Memorial Sloan Kettering Cancer Center</h3>
        <p class="meta">New York, NY · 2018–2022</p>
        <ul>
          <li>Mapped filing with clinical staff, IT, operations and health information management. Proposed a button to file messages directly into the chart. IT and UX built their version after I changed roles.</li>
          <li>Reviewed printing and scanning costs with the head of finance. The 20% decrease in 2018–2019 covered more than the filing workflow.</li>
          <li>Rewrote CPR certification language with physicians and legal. The department certified a month before the original deadline, no extension.</li>
        </ul>
      </article>
      <article aria-labelledby="army-role">
        <h3 id="army-role">Commissioned Officer · NJ Army National Guard</h3>
        <p class="meta">2013–2026 · Platoon Leader, Company Commander, Brigade Medical Supply Officer</p>
        <ul>
          <li>Cut medical resupply from 1–2 months to 1–2 weeks by moving the warehouse closer to seven aid stations, according to my Officer Evaluation Report.</li>
          <li>Built shared order tracking and standardized communication across three countries. My Officer Evaluation Report records 60% lower spending and a 15% efficiency gain in critical supply delivery.</li>
        </ul>
      </article>
    </section>

    <section aria-labelledby="product-heading">
      <h2 id="product-heading">Product design experience</h2>
      <article aria-labelledby="grove-role">
        <h3 id="grove-role">Founder, Product Designer, Developer · FloraGrove</h3>
        <p class="meta">Independent product · 2025–Present · Functional prototype, Phase 2 of 3</p>
        <ul>
          <li>Moved plants to the first screen after observing navigation problems in a five-person usability study. A separate 37-person survey helped prioritize 3 of 12 features. The revised flow awaits retesting.</li>
        </ul>
      </article>
    </section>

    <section class="education" aria-labelledby="education-heading">
      <h2 id="education-heading">Education and credentials</h2>
      <p><strong>Education:</strong> MS in Human Factors in Information Design, Bentley University (starts January 2027, expected May 2028); Master of Healthcare Administration, with honors, Rutgers University; Bachelor of Science, Public Health, Rutgers University; Associate of Science, Valley Forge Military College</p>
      <p><strong>Credentials:</strong> Google UX Design Certificate; Lean Six Sigma Green Belt, Purdue; UX, Data Analytics, and Software Engineering Bootcamps, Noble Desktop</p>
    </section>
  </main>
</body>
</html>
"""


def healthcare_html() -> str:
    """Reuse the proven semantic document shell with healthcare-first content."""
    html = HTML
    return (
        html.replace("Hillary Esposito - UX Designer and Researcher Resume",
                     "Hillary Esposito - Healthcare Product and Service Designer Resume")
        .replace("UX Designer &amp; Researcher · Healthcare and Internal Tools",
                 "Healthcare Product &amp; Service Designer · Clinical Workflows")
        .replace("Healthcare systems and workflow experience", "Healthcare product and service experience")
    )


def build_pdf(variant: str = "portfolio") -> Path:
    if not CHROME.is_file():
        raise FileNotFoundError(
            f"Chrome was not found at {CHROME}. Set PORTFOLIO_CHROME_BIN to a Chromium executable."
        )

    filename = FILENAMES[variant]
    source_html = HTML if variant == "portfolio" else healthcare_html()

    with tempfile.TemporaryDirectory(prefix=f"{variant}-resume-") as temp_name:
        temp_dir = Path(temp_name)
        html_path = temp_dir / "resume.html"
        pdf_path = temp_dir / filename
        html_path.write_text(source_html, encoding="utf-8")

        # Use the same isolated Chrome session as the portfolio browser checks.
        # Wait for fonts before paginating and reject unexpected extra pages in QA.
        subprocess.run(
            [
                "node", "-e", """
const { chromium } = require("playwright-core");
(async () => {
  const [executablePath, url, path] = process.argv.slice(1);
  const browser = await chromium.launch({ executablePath });
  try {
    const page = await browser.newPage();
    await page.goto(url);
    await page.evaluate(() => document.fonts.ready);
    await page.pdf({ path, tagged: true, preferCSSPageSize: true, printBackground: true });
  } finally {
    await browser.close();
  }
})().catch(error => { console.error(error); process.exitCode = 1; });
""",
                str(CHROME), html_path.as_uri(), str(pdf_path),
            ],
            cwd=ROOT,
            check=True,
        )

        if not pdf_path.is_file():
            raise RuntimeError("Chrome completed without producing the résumé PDF.")

        destinations = [
            ROOT / "my-app/public/assets" / filename,
        ]
        for destination in destinations:
            destination.parent.mkdir(parents=True, exist_ok=True)
            copyfile(pdf_path, destination)
            print(destination)
        return destinations[0]


def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument(
        "--variant",
        choices=["portfolio", "healthcare", "all"],
        default="portfolio",
        help="Semantic résumé variant to export (default: portfolio).",
    )
    args = parser.parse_args()
    variants = FILENAMES if args.variant == "all" else (args.variant,)
    for variant in variants:
        build_pdf(variant)


if __name__ == "__main__":
    main()
