# Temporal Decoupling Framework: Primary Foundations & Live Site Architecture

Official source code repository and theoretical pre-print library for the **Temporal Decoupling Framework**. This repository contains the source code for the production web application hosted at [temporaldecoupling.com](https://temporaldecoupling.com/), complete manuscript pre-prints, LaTeX source files, interactive visualization models, and the standalone first-principles Python verification suite (`v11.0/substrate_verification.py`).

---

## 1. Executive Framework Overview

Standard formulations of modern physics operate within a single local observational slice, giving rise to quantum measurement paradoxes, subatomic mass gap mysteries, and the $5\sigma$ Hubble tension. The **Temporal Decoupling Framework** resolves these anomalies by establishing the **Dual-Frame Postulate**, decoupling physical reality into:

1. **The 3rd-Person Absolute Substrate Frame (The Timeless Sea, TSC)**: A pressurized, zero-charge 3D elastic background fluid continuum ($\rho_0 = 6.7 \times 10^{17}\text{ kg/m}^3$, $P_0 = 6.022 \times 10^{34}\text{ Pa}$) containing stationary topological vortex filaments.
2. **The 1st-Person Observer Frame**: A dynamic 4D timeline hypersurface ($\Sigma$) sweeping forward at metric wave speed $c = \sqrt{P_0 / \rho_0} \approx 2.9979 \times 10^8\text{ m/s}$.

Through this continuum hydrodynamic lens, fundamental constants, hadronic rest masses, and cosmological expansion rates emerge from a single universal geometric invariant: the **Master-Lock Scaling Identity** ($M = 1.0442$).

---

## 2. Live Production Site Architecture & Page Map

The production web application at [temporaldecoupling.com](https://temporaldecoupling.com/) is organized across six primary routes, providing an intuitive, modular structure for theoretical exploration, interactive visualization, numerical auditing, and academic correspondence:

### 🌐 [`/` — Home Page](https://temporaldecoupling.com/)
* **Core Content**: Executive overview of the Dual-Frame Postulate, baseline continuum parameters ($\rho_0, P_0, c$), and first-principles summary of the Master-Lock Identity ($M = 1.0442$).
* **Interactive Modules**: Features the **Double-Prism Causal Refraction Explorer** (allowing users to adjust $H_{\text{Local}}$ and perturb $M$) and the **Inline Full Monograph Reader** for instant browsing of all four manuscripts.

### 📜 [`/manuscripts` — Archival Pre-Print Library](https://temporaldecoupling.com/manuscripts)
* **Core Content**: Pre-print repository housing the four core theoretical papers with full abstracts, key derived formulae, and downloadable PDF pre-prints:
  * **Paper 1**: *Substrate Mechanics & Continuum Ontology: A Unified Framework* (`paper-1-substrate-mechanics.pdf`)
  * **Sub-Paper A**: *Quantum Hydrodynamics of Hadronic Mass Synthesis & Lepton Immunity* (`sub-paper-a-hadronic-mass.pdf`)
  * **Sub-Paper B**: *Cosmological Line-of-Sight Refraction & The Multi-Tier Hubble Tension* (`sub-paper-b-cosmology.pdf`)
  * **Sub-Paper C**: *Topological Flow-Tubes, Neutrino Glitch Mechanics, & L2 Space Protocols* (`sub-paper-c-quantum-topology.pdf`)
* **Features**: Accordion panels for abstracts and derived equations, one-click BibTeX citation copy buttons, and downloadable text briefs (`.txt`).

### ⚛️ [`/particles` — Subatomic Particle Taxonomy & Mass Ledger](https://temporaldecoupling.com/particles)
* **Core Content**: First-principles quantum hydrodynamic mass derivations replacing Higgs Yukawa couplings with mechanical cavitation enthalpy against ambient hydrostatic pressure $P_0$.
* **Key Derivations**:
  * **Fine-Structure Constant**: Derived as an acoustic impedance ratio $\alpha = Z_{\text{surface}} / (Z_{\text{bulk}} \cdot \xi) \approx 1/137.036$.
  * **Lepton Immunity**: Explains why Class 2 electrons ($L_c = 1$) incur zero 3D bulk volume drag ($V_{\text{bulk}} = 0 \implies M_e = 0.511\text{ MeV}$).
  * **Proton Rest Mass**: $M_p = (8.99 + 888.00 + 1.56) \times 1.0442 = 938.27\text{ MeV}$.
  * **Neutron-Proton Splitting**: $+0.268\%$ core volume relaxation yielding $\Delta M = +1.293\text{ MeV}$.

### 📊 [`/visual-models` — Interactive Models & Simulators](https://temporaldecoupling.com/visual-models)
* **Core Content**: Suite of interactive SVG schematics and client-side simulation modules demonstrating continuum mechanics:
  * **Double-Prism Causal Refraction Diagram**: Visualizing light paths stepping down across Phase D, Phase C, and Phase B density regimes.
  * **Flow-Line Emergence Simulator**: Demonstrating motion-blur streak formation as the 4D timeline sweeps across static worldlines.
  * **Sun-Earth L2 Qubit Coherence Simulator**: Modeling chronometric friction suppression at the L2 gravitational saddle ($\nabla P = 0$), predicting a $\ge 250\times$ $T_2$ coherence extension.
  * **Particle Power Spectrum Chart**: Vector coordinate map of particle stability and mass depth.

### 🧪 [`/verification` — Automated Numerical Verification Suite](https://temporaldecoupling.com/verification)
* **Core Content**: Live interactive terminal and parameter perturbation engine running `v11.0/substrate_verification.py`.
* **Features**: Zero-dependency Python verification suite evaluating all continuum constants, hadronic masses, and cosmological expansion tiers from first principles with zero experimental tuning inputs. Includes the **Master Parameter Ledger**.

### ✉️ [`/contact` — Academic Correspondence & Referee Form](https://temporaldecoupling.com/contact)
* **Core Content**: Dedicated peer-review submission portal integrated with Formspree for referee commentary, empirical test proposals, and source repository enquiries.
* **Archival Metadata**: Lists principal investigator details, institutional affiliations, ORCID ID (`0009-0009-3168-5560`), and Zenodo DOIs.

---

## 3. Key Derived Equations & Mathematical Invariants

| Physical Quantity | First-Principles Formulation | Derived Value | Empirical Benchmark |
| :--- | :--- | :--- | :--- |
| **Continuum Speed of Light** | $c = \sqrt{\frac{P_0}{\rho_0}}$ | $2.9979 \times 10^8\text{ m/s}$ | $2.9979 \times 10^8\text{ m/s}$ (Exact) |
| **Master-Lock Identity** | $M \equiv \left(\frac{4}{3}\right)^{1/3} \bigl[1 - f(\theta_C)\bigr] \bigl[1 + 3g(n)\bigr]$ | **$1.0442$** | Geometrically Invariant |
| **Acoustic Coupling** | $\alpha = \frac{Z_{\text{surface}}}{Z_{\text{bulk}} \cdot \xi}$ | **$1 / 137.036$** | $1 / 137.035999$ (CODATA) |
| **Proton Rest Mass** | $M_p = (\sum \Omega_{\text{bare}} + \Omega_{\text{drag}}) \times M$ | **$938.27\text{ MeV}$** | $938.272\text{ MeV}$ (CODATA) |
| **Neutron-Proton Splitting** | $\Delta M = M_n - M_p$ | **$+1.293\text{ MeV}$** | $+1.2933\text{ MeV}$ (CODATA) |
| **Tier 2 Expansion Rate** | $H_{\text{Tier 2}} = \frac{H_{\text{Local}}}{M}$ | **$69.95\text{ km/s/Mpc}$** | $69.80 \pm 1.70$ (CCHP TRGB) |
| **Tier 3 Cosmic Baseline** | $H_{\text{Tier 3}} = \frac{H_{\text{Local}}}{M^2}$ | **$66.99\text{ km/s/Mpc}$** | $67.40 \pm 0.50$ (Planck CMB) |

---

## 4. Automated First-Principles Verification Suite

The repository includes a zero-dependency Python verification script located at `public/v11.0/substrate_verification.py`. It verifies every fundamental constant, mass gap floor, and cosmological refractive tier in under 1 second.

### Running the Audit Script Locally:
```bash
# Execute standalone verification audit
python3 public/v11.0/substrate_verification.py

# Execute with detailed ledger export
python3 public/v11.0/substrate_verification.py --export-ledger
```

---

## 5. Repository Directory Layout

The website is built with **Astro 6** and **Tailwind CSS**, designed for static deployment to **Cloudflare Pages**:

```text
temporal-decoupling-site/
├── public/
│   ├── favicon.svg
│   ├── apple-touch-icon.png
│   ├── favicon-96x96.png
│   ├── favicon.ico
│   ├── robots.txt
│   ├── site.webmanifest
│   ├── web-app-manifest-192x192.png
│   ├── web-app-manifest-512x512.png
│   ├── papers/                           ← Public manuscript PDFs
│   │   ├── paper-1-substrate-mechanics.pdf
│   │   ├── sub-paper-a-hadronic-mass.pdf
│   │   ├── sub-paper-b-cosmology.pdf
│   │   └── sub-paper-c-quantum-topology.pdf
│   └── v11.0/
│       └── substrate_verification.py     ← Zero-dependency Python verification script
├── src/
│   ├── components/                       ← Modular UI & Visualizer Components
│   ├── layouts/
│   │   └── BaseLayout.astro              ← Base HTML shell & KaTeX script loader
│   └── pages/                            ← Primary Site Routes
│       ├── index.astro                   ← Route: /
│       ├── manuscripts.astro             ← Route: /manuscripts/
│       ├── verification.astro            ← Route: /verification/
│       ├── sitemap.xml                   ← Route: /
sitemap.xml/
│       ├── contact.astro                 ← Route: /contact/
│       ├── thanks.astro                  ← Route: /thanks/ (Formspree redirect)
│       ├── particles/
│       │   ├── index.astro               ← Route: /particles/
│       │   ├── proton.astro              ← Route: /particles/proton/
│       │   ├── leptons.astro             ← Route: /particles/leptons/
│       │   ├── photons.astro             ← Route: /particles/photons/
│       │   └── neutrinos.astro           ← Route: /particles/neutrinos/
│       └── visual-models/
│           ├── index.astro               ← Route: /visual-models/
│           ├── hubble-refraction.astro   ← Route: /visual-models/hubble-refraction/
│           ├── quantum-topology.astro    ← Route: /visual-models/quantum-topology/
│           └── flow-tubes.astro          ← Route: /visual-models/flow-tubes/
├── .npmrc
├── astro.config.mjs
├── package.json
├── tailwind.config.mjs
└── wrangler.json
```

---

## 6. Local Development & Deployment

### Prerequisites
* **Node.js**: `v20.0.0` or higher
* **npm**: `v10.0.0` or higher

### Local Setup
```bash
# Clone the repository
git clone https://github.com/Hollis-Roberts/temporal-decoupling-site.git
cd temporal-decoupling-site

# Install dependencies
npm install

# Start local development server
npm run dev
```
Navigate to `http://localhost:4321` to preview the site locally.

### Production Build & Deployment
```bash
# Test production build locally
npm run build

# Deploy to Cloudflare Pages via Git push
git add .
git commit -m "Update site layout and manuscript documentation"
git push origin main
```

---

## 7. Archival Metadata & BibTeX Citations

### Concept Citation
```bibtex
@misc{roberts2026substrate,
  author       = {Roberts, Hollis},
  title        = {{Substrate Framework: Primary Foundations \& Continuum Architecture (v11.0)}},
  year         = {2026},
  month        = nov,
  publisher    = {Zenodo},
  version      = {11.0.0},
  doi          = {10.5281/zenodo.21497378},
  url          = {https://doi.org/10.5281/zenodo.21497378}
}
```

### Full Framework Suite Citation
```bibtex
@article{roberts2026temporaldecoupling,
  author       = {Roberts, Hollis and The Temporal Decoupling Framework Collaboration},
  title        = {{Temporal Decoupling: A Unified Theory of the Timeless Sea}},
  journal      = {Substrate Framework Series},
  year         = {2026},
  month        = nov,
  version      = {11.0.0},
  doi          = {10.5281/zenodo.24491111},
  url          = {https://temporaldecoupling.com}
}
```

---

### License & Correspondence
* **Source Code**: MIT License.
* **Pre-Print Manuscripts**: Creative Commons Attribution 4.0 International (CC BY 4.0).
* **Principal Investigator**: Hollis Roberts (`ORCID: 0009-0009-3168-5560`)
* **Editorial & Research Contact**: `contact@temporaldecoupling.org`
