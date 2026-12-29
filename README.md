<div align="center">

# Quantum Protein Folding

**An interactive quantum-classical protein folding simulation platform that visualizes protein structures, compares energy optimization approaches, and explores quantum computing applications in computational biology.**

[![Live Demo](https://img.shields.io/website?url=https%3A%2F%2Fquantum-protein-folding.vercel.app%2F&label=Vercel%20Live%20Demo&style=flat-square)](https://quantum-protein-folding.vercel.app/)
[![Backend API](https://img.shields.io/website?url=https%3A%2F%2Fquantum-protein-folding-api.onrender.com%2Fdocs&label=Render%20API&style=flat-square)](https://quantum-protein-folding-api.onrender.com/docs)
[![Python](https://img.shields.io/badge/Python-3.10%2B-3776AB?style=flat-square&logo=python&logoColor=white)](https://www.python.org/)
[![FastAPI](https://img.shields.io/badge/Backend-FastAPI-009688?style=flat-square&logo=fastapi&logoColor=white)](https://fastapi.tiangolo.com/)
[![React](https://img.shields.io/badge/Frontend-React_19-61DAFB?style=flat-square&logo=react&logoColor=black)](https://react.dev/)
[![JavaScript](https://img.shields.io/badge/Language-JavaScript_(JSX)-F7DF1E?style=flat-square&logo=javascript&logoColor=black)](https://developer.mozilla.org/docs/Web/JavaScript)
[![Vite](https://img.shields.io/badge/Build-Vite-646CFF?style=flat-square&logo=vite&logoColor=white)](https://vite.dev/)
[![Three.js](https://img.shields.io/badge/3D-Three.js%20%2B%20R3F-049EF4?style=flat-square)](https://threejs.org/)
[![Qiskit](https://img.shields.io/badge/Quantum-Qiskit-6929C4?style=flat-square&logo=qiskit&logoColor=white)](https://qiskit.org/)
[![NumPy](https://img.shields.io/badge/Numerics-NumPy-013243?style=flat-square&logo=numpy&logoColor=white)](https://numpy.org/)

<p>
  <a href="https://quantum-protein-folding.vercel.app/">Live Application</a> ·
  <a href="https://quantum-protein-folding-api.onrender.com/docs">API Documentation</a> ·
  <a href="https://github.com/Renu436/quantum_protein_folding">GitHub Repository</a>
</p>

<img src="assets/quantum-protein-folding-workflow.svg" alt="Quantum Protein Folding: Hybrid Quantum-Classical Optimization Pipeline" width="100%" />

</div>

---

## ◈ Live Demo

The platform is deployed and publicly reachable:

- 🚀 **Launch Live Application:** <https://quantum-protein-folding.vercel.app/>
- ⚙️ **Backend API (base URL):** <https://quantum-protein-folding-api.onrender.com> — API surface is `POST /simulate`; the root path intentionally returns 404 because no `/` route is defined
- 📚 **API Documentation (Swagger):** <https://quantum-protein-folding-api.onrender.com/docs>

The React frontend is hosted on **Vercel** and the FastAPI backend is hosted on **Render**. The frontend
reads the backend URL from the `VITE_API_BASE_URL` environment variable, so the deployed UI talks to the
Render API while local development falls back to `http://127.0.0.1:8000`.

> Note: the Render service runs on a free instance and can sleep when idle; the first request after a
> pause may take extra seconds while the service wakes.

---

## ◈ Overview

**Quantum Protein Folding** is a research-oriented computational project that explores the application of
quantum optimization techniques to the protein folding problem.

The system uses the **Hydrophobic-Polar (HP) model** to represent protein sequences and formulates the
folding process as an optimization problem. By integrating the **Quantum Approximate Optimization Algorithm
(QAOA)** with classical optimization techniques, the project investigates how quantum-inspired approaches
can contribute to finding low-energy protein conformations.

The platform combines scientific computation, quantum algorithms, backend services, and interactive 3D
visualization into a unified application.

### Research Objectives

- Model protein folding using the 3D HP lattice model.
- Formulate protein conformations as combinatorial optimization problems.
- Implement QAOA using Qiskit.
- Compare quantum and classical optimization approaches.
- Analyze energy minimization and solution quality.
- Visualize optimized protein conformations in 3D.

---

## ◈ Architecture

The deployed system flows from the user's browser through the React frontend to the FastAPI service,
which runs the hybrid folding pipeline and returns real simulation output that the frontend renders as
metrics, charts, and an interactive 3D structure.

```mermaid
flowchart LR
    U["User"] --> F["React Frontend (Vercel)
    Sequence input · Validation · Results · Charts · 3D Viewer"]
    F -->|"POST /simulate { sequence }"| B["FastAPI Backend (Render)"]
    B --> P["Protein Folding Simulation
    HP validation · 3D lattice folds · Energy evaluation"]
    P --> C["Classical Optimization
    Simulated annealing baseline · Energy trajectory"]
    P --> Q["Quantum Optimization
    QUBO → Ising → Pauli Hamiltonian → QAOA"]
    C --> R["Simulation Results
    Energies · Runtimes · Lattice positions · Folding frames"]
    Q --> R
    R -->|"JSON response"| F
    F --> V["3D Protein Visualization (React Three Fiber)"]
    F --> E["Energy Analysis Charts (Recharts)"]

    style U fill:#0b1120,stroke:#38bdf8,color:#e2e8f0
    style F fill:#172554,stroke:#38bdf8,color:#e2e8f0
    style B fill:#0f172a,stroke:#a78bfa,color:#e2e8f0
    style P fill:#111827,stroke:#22d3ee,color:#e2e8f0
    style C fill:#064e3b,stroke:#34d399,color:#e2e8f0
    style Q fill:#312e81,stroke:#a78bfa,color:#e2e8f0
    style R fill:#164e63,stroke:#22d3ee,color:#e2e8f0
    style V fill:#1e1b4b,stroke:#818cf8,color:#e2e8f0
    style E fill:#0c4a6e,stroke:#22d3ee,color:#e2e8f0
```

### Module Responsibilities

| Module | Responsibility |
|---|---|
| `frontend/` | React dashboard: sequence workspace, execution controls, results, 3D viewer, energy analysis |
| `main.py` | FastAPI app, CORS policy, `/simulate` orchestration |
| `protein/` | HP sequence validation, 3D lattice fold generation, contact energy, folding frames |
| `quantum/` | QUBO construction, Ising conversion, Pauli Hamiltonian, QAOA execution |
| `classical/` | Simulated annealing baseline (`monte_carlo.py` is a legacy module not used by `/simulate`) |
| `utils/` | Execution timing helpers |
| `scripts/` | Backend smoke test that boots uvicorn and exercises `/simulate` |
| `tests/` | QUBO/Ising unit tests |

---

## ◈ Technology Stack

Documented from the actual repository files (`requirements.txt`, `frontend/package.json`).

### Frontend (`frontend/`)

| Technology | Role |
|---|---|
| React 19 + JavaScript (JSX) | Application UI |
| Vite 7 | Development server and production builds |
| Tailwind CSS 4 | Styling and glassmorphism design system |
| Three.js + React Three Fiber + Drei | Interactive 3D lattice visualization (lazy-loaded chunk) |
| Recharts | Annealing-energy and comparison charts |
| Framer Motion | Page, card, and result animations (respects reduced-motion) |
| Lucide React | Icon set |
| Fetch API | Async `POST /simulate` requests with timeout and error handling |

### Backend

| Technology | Role |
|---|---|
| Python 3.10+ | Runtime |
| FastAPI | HTTP API and request validation (Pydantic model) |
| Uvicorn | ASGI server |

### Scientific Computing

| Technology | Role |
|---|---|
| NumPy | Numerical support and RNG |
| Qiskit | QAOA execution via `SparsePauliOp` Hamiltonians |
| Simulated annealing (pure Python) | Classical baseline implemented in `classical/simulated_annealing.py` |

### Deployment

| Platform | Role |
|---|---|
| Vercel | Static frontend hosting and builds |
| Render | FastAPI backend hosting |

---

## ◈ Features

Implemented and verifiable in the source code:

- **Protein sequence input** — HP-model textarea with real-time H/P validation, residue counts, random
  sequence generation, copy, and clear actions (`frontend/src/components/InputForm.jsx`).
- **Quantum-classical simulation** — one backend run computes both the simulated-annealing baseline and
  the quantum pipeline result for the same sequence (`main.py`).
- **Classical and quantum energy comparison** — metric cards show both energies, their difference with a
  direction indicator, and per-run pipeline labeling (`ResultsPanel.jsx`, `formatMetrics.js`).
- **3D protein structure visualization** — backend lattice `positions` rendered as hydrophobic/polar
  residues with bonds, hydrophobic contacts, orbit/zoom/pan, hover info, camera reset, auto-rotation,
  and playback of backend folding frames (`ProteinViewer3D.jsx`). No structure is fabricated; missing
  coordinates render an explicit empty state.
- **Energy curve visualization** — the backend `energy_curve` annealing trajectory is plotted with an
  animated line, custom dark tooltip, gradient accents, axes, and a QAOA final-energy reference line
  (`EnergyChart.jsx`).
- **Execution-time comparison** — classical and quantum solver runtimes plus total execution time are
  displayed per run, with a session history table of past real responses.
- **FastAPI backend integration** — centralized integration layer with network, HTTP, timeout,
  malformed-response, and rejected-sequence error states (`services/projectIntegration.js`).

Scientific honesty built into the UI:

- Energies are HP-model lattice energies, not kcal/mol free energies.
- Sequences of up to 18 residues take the QUBO → Ising → QAOA path; longer sequences take a backend
  fast path that returns a classical-surrogate quantum value, and the dashboard labels those runs
  accordingly instead of presenting them as executed QAOA results.

---

## ◈ API

### `POST /simulate`

Request body (the sequence is the only accepted input; solver parameters are fixed server-side):

```json
{
  "sequence": "HPPH"
}
```

Successful response (actual structure returned by `main.py`):

```json
{
  "positions": [[0, 0, 0], [0, -1, 0], [0, -1, -1], [0, 0, -1]],
  "animation": [[[0, 0, 0]], [[0, 0, 0], [0, 1, 0]]],
  "sequence": "HPPH",
  "energy_classical": -1.0,
  "energy_quantum": -0.35,
  "energy_curve": [0, -1, -1, 0],
  "time_classical": 0.0834,
  "time_quantum": 0.0002
}
```

Response fields:

| Field | Meaning |
|---|---|
| `sequence` | Uppercased HP sequence that was simulated |
| `positions` | 3D lattice coordinates (one `[x, y, z]` per residue) of the best classical fold |
| `animation` | Folding frames; frame *k* contains the first *k* residue positions, used by the 3D playback |
| `energy_classical` | Best hydrophobic-contact energy found by the simulated-annealing baseline |
| `energy_quantum` | Final energy associated with the quantum pipeline (QAOA path for ≤ 18 residues, backend surrogate value above that) |
| `energy_curve` | Per-iteration annealing energies; one point per simulated-annealing iteration |
| `time_classical` | Wall-clock seconds spent in the classical baseline |
| `time_quantum` | Wall-clock seconds spent in the quantum stage |

Invalid input returns HTTP 200 with `{"error": "Invalid sequence"}`, which the frontend surfaces as an
error state. Interactive schema explorer: <https://quantum-protein-folding-api.onrender.com/docs>

---

## ◈ Deployment Configuration

The frontend reads its backend base URL from one build-time environment variable:

```env
VITE_API_BASE_URL=https://quantum-protein-folding-api.onrender.com
```

This variable configures the frontend to communicate with the deployed Render API. When it is absent
(local development), the frontend falls back to `http://127.0.0.1:8000`. Production builds fail
deliberately if no API URL is configured, so a bundle can never silently ship the localhost fallback;
`npm run build:local` opts into an intentional local-backend production build. No secrets, credentials,
or private environment variables are required or documented here.

---

## ◈ Installation and Local Development

### 01. Clone the Repository

```bash
git clone https://github.com/Renu436/quantum_protein_folding.git
cd quantum_protein_folding
```

### 02. Create and Activate a Python Virtual Environment

```bash
python3 -m venv venv
source venv/bin/activate
```

### 03. Install Backend Dependencies

```bash
pip install --upgrade pip
pip install -r requirements.txt
```

### 04. Start the FastAPI Server

```bash
uvicorn main:app --reload
```

Backend: <http://127.0.0.1:8000> · Swagger docs: <http://127.0.0.1:8000/docs>

### 05. Install Frontend Dependencies

```bash
cd frontend
npm install
```

### 06. Start the Vite Development Server

```bash
npm run dev
```

Frontend: <http://localhost:5173>. The dev server falls back to the local backend automatically; copy
`frontend/.env.example` to `frontend/.env` to point local development at another backend.

Optional checks:

```bash
npm run build          # production build (requires VITE_API_BASE_URL)
npm run build:local    # production build intentionally targeting the local backend
python scripts/smoke_test.py   # boots uvicorn and exercises POST /simulate
```

---

## ◈ Project Structure

```text
quantum_protein_folding/
│
├── frontend/                     # React + Vite dashboard
│   ├── src/
│   │   ├── components/
│   │   │   ├── EnergyChart.jsx
│   │   │   ├── HeroSection.jsx
│   │   │   ├── InputForm.jsx
│   │   │   ├── Loader.jsx
│   │   │   ├── MetricCard.jsx
│   │   │   ├── Navbar.jsx
│   │   │   ├── ParticleBackground.jsx
│   │   │   ├── ProteinViewer3D.jsx
│   │   │   ├── ResultsPanel.jsx
│   │   │   ├── SimulationConfig.jsx
│   │   │   ├── SimulationControls.jsx
│   │   │   └── Tooltip.jsx
│   │   ├── pages/
│   │   │   ├── Analysis.jsx
│   │   │   ├── Dashboard.jsx
│   │   │   ├── Simulation.jsx
│   │   │   └── Visualization.jsx
│   │   ├── services/
│   │   │   └── projectIntegration.js
│   │   ├── hooks/
│   │   │   └── useSimulation.js
│   │   ├── utils/
│   │   │   ├── exportResults.js
│   │   │   ├── formatMetrics.js
│   │   │   └── validation.js
│   │   ├── config/
│   │   │   └── apiConfig.js
│   │   ├── styles/
│   │   │   └── globals.css
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── index.html
│   ├── package.json
│   ├── vite.config.js
│   └── .env.example
│
├── protein/                       # HP model core
│   ├── animation.py               # Folding frames for 3D playback
│   ├── energy3d.py                # H-H contact energy
│   ├── lattice3d.py                # Self-avoiding 3D folds
│   └── sequence.py                 # H/P validation
│
├── quantum/                       # Quantum pipeline
│   ├── hamiltonian.py             # QUBO → Ising conversion
│   ├── pauli_hamiltonian.py       # SparsePauliOp construction
│   ├── qaoa_advanced.py           # QAOA execution
│   └── qubo_3d_real.py            # QUBO formulation
│
├── classical/                     # Classical baselines
│   ├── monte_carlo.py             # Legacy module (not used by /simulate)
│   └── simulated_annealing.py     # Annealing baseline + energy curve
│
├── scripts/
│   └── smoke_test.py               # End-to-end backend smoke test
│
├── tests/
│   └── test_qubo.py                # QUBO/Ising unit tests
│
├── utils/
│   └── timer.py                    # Execution timing
│
├── assets/
│   └── quantum-protein-folding-workflow.svg
│
├── main.py                         # FastAPI app and /simulate endpoint
├── config.py                       # Project constants
├── requirements.txt
└── README.md
```

---

## ◈ Scientific Foundation

### Hydrophobic-Polar (HP) Model

The HP model simplifies protein sequences into two residue types:

| Symbol | Residue | Behavior |
|:---:|---|---|
| H | Hydrophobic | Tends to form contacts with other hydrophobic residues |
| P | Polar | Represents polar residues |

The objective is to identify a valid protein conformation that maximizes non-consecutive hydrophobic
interactions. The energy function is:

\[
E(S)=-\sum_{(i,j)\in C(S)}\delta_{H_i,H_j}
\]

Where:

- \(S\) represents a protein conformation.
- \(C(S)\) represents non-consecutive neighboring residue pairs.
- \(\delta_{H_i,H_j}=1\) when both residues are hydrophobic.

Lower energy corresponds to a more favorable HP-model conformation.

### Quantum Approximate Optimization Algorithm

QAOA is a hybrid quantum-classical algorithm for combinatorial optimization. The QAOA state is:

\[
|\gamma,\beta\rangle =
U_M(\beta_p)U_C(\gamma_p)\cdots
U_M(\beta_1)U_C(\gamma_1)|+\rangle^{\otimes n}
\]

The project builds the cost Hamiltonian from the folding QUBO, executes the parameterized circuit on a
Qiskit simulator, and optimizes the circuit angles classically.

### Hybrid Pipeline

1. Validate and uppercase the HP sequence.
2. Generate self-avoiding 3D lattice folds.
3. Evaluate hydrophobic-contact energies.
4. Formulate the QUBO and convert it to an Ising Hamiltonian.
5. Execute QAOA (≤ 18 residues) or the backend surrogate path.
6. Return energies, runtimes, lattice positions, and folding frames.
7. Render results, charts, and the interactive 3D structure in the frontend.

---

## ◈ Future Enhancements

Planned, not yet implemented:

- Benchmark harness comparing annealing, Monte Carlo, and QAOA across sequence sets.
- Real QAOA execution for sequences longer than 18 residues via deeper circuits or decomposition.
- Noise-aware QAOA and adaptive circuit depth on IBM Quantum Runtime.
- Energy-landscape visualization beyond the returned annealing trajectory.
- Persistent experiment history and shareable run links.
- Alternative lattice geometries and richer energy functions.

---

## ◈ References

- [Qiskit Documentation](https://docs.quantum.ibm.com/)
- [Qiskit Optimization](https://qiskit-community.github.io/qiskit-optimization/)
- [IBM Quantum Learning](https://quantum.cloud.ibm.com/learning)
- [FastAPI Documentation](https://fastapi.tiangolo.com/)
- [React Three Fiber](https://r3f.docs.pmnd.rs/)
- [Recharts](https://recharts.org/)
- [NumPy Documentation](https://numpy.org/doc/)

---

<div align="center">

## ◈ Built at the Intersection of Biology & Quantum Computing

*Exploring how quantum algorithms can approach complex biological optimization problems.*

**Developed by Maddineni Renuka Chowdary**

<a href="https://github.com/Renu436">GitHub</a>
&nbsp; · &nbsp;
<a href="https://www.linkedin.com/in/renuka-maddineni/">LinkedIn</a>

</div>
