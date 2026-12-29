&#x20;\<div align="center">

# ⚛️ QUANTUM PROTEIN FOLDING

### `QUANTUM COMPUTING × COMPUTATIONAL BIOLOGY × AI`

\<img src="[https://readme-typing-svg.demolab.com?font=Fira+Code&weight=600&size=20&duration=3000&pause=1000&color=22D3EE&center=true&vCenter=true&width=750&lines=Simulating+the+Future+of+Protein+Folding;Exploring+Quantum+Optimization+with+QAOA;Bridging+Quantum+Computing+and+Biology;Visualizing+Molecular+Structures+in+3D](https://readme-typing-svg.demolab.com?font=Fira+Code\&weight=600\&size=20\&duration=3000\&pause=1000\&color=22D3EE\&center=true\&vCenter=true\&width=750\&lines=Simulating+the+Future+of+Protein+Folding;Exploring+Quantum+Optimization+with+QAOA;Bridging+Quantum+Computing+and+Biology;Visualizing+Molecular+Structures+in+3D)" alt="Typing animation" />

**An interactive quantum-classical protein folding simulation platform that visualizes protein structures, compares energy optimization approaches, and explores quantum computing applications in computational biology.**

\<br/>

\<a href="[https://quantum-protein-folding.vercel.app/](https://quantum-protein-folding.vercel.app/)">
&#x20; \<img src="[https://img.shields.io/badge/🚀\_LIVE_DEMO-Launch_Application-0891B2?style=for-the-badge&logo=vercel&logoColor=white](https://img.shields.io/badge/🚀_LIVE_DEMO-Launch_Application-0891B2?style=for-the-badge\&logo=vercel\&logoColor=white)" alt="Live Demo"/>
\</a>
\<a href="[https://github.com/Renu436/quantum_protein_folding](https://github.com/Renu436/quantum_protein_folding)">
&#x20; \<img src="[https://img.shields.io/badge/⭐\_SOURCE_CODE-GitHub-181717?style=for-the-badge&logo=github&logoColor=white](https://img.shields.io/badge/⭐_SOURCE_CODE-GitHub-181717?style=for-the-badge\&logo=github\&logoColor=white)" alt="GitHub Repository"/>
\</a>

\<br/>\<br/>







\


\<br/>



\


\<br/>\<br/>

\<img src="assets/quantum-protein-folding-workflow\.svg" width="100%" alt="Quantum Protein Folding Hybrid Optimization Workflow"/>

\<br/>

**MODEL. OPTIMIZE. VISUALIZE. EXPLORE.**

\</div>

---

## ◈ NAVIGATION

\<div align="center">

[Overview](#-overview) ·
[Live Demo](#-live-application) ·
[Features](#-features) ·
[Architecture](#-architecture) ·
[Tech Stack](#-technology-stack) ·
[Quantum Pipeline](#-quantum-optimization-pipeline) ·
[API](#-api-reference) ·
[Installation](#-installation) ·
[Science](#-scientific-foundation) ·
[Future Work](#-future-enhancements)

\</div>

---

## ◈ OVERVIEW

**What if quantum computing could help us explore the complexity of protein folding?**

Protein folding is a fundamental problem in computational biology. Finding favorable protein conformations involves navigating an enormous configuration space while minimizing the system's energy.

**Quantum Protein Folding** explores this challenge through a hybrid quantum-classical optimization framework.

The platform integrates:

- **Hydrophobic-Polar Model:** Represents protein sequences using hydrophobic and polar residues.
- **Quantum Optimization:** Formulates folding as a combinatorial optimization problem using QUBO and QAOA.
- **Classical Optimization:** Implements simulated annealing as a classical baseline.
- **Scientific Visualization:** Renders protein conformations using interactive 3D visualization.
- **Performance Analysis:** Compares energy values and execution times across optimization approaches.

### Research Objectives

| Research Area         | Objective                                      |
| --------------------- | ---------------------------------------------- |
| Computational Biology | Model protein folding using a 3D HP lattice    |
| Optimization          | Formulate folding as a QUBO problem            |
| Quantum Computing     | Implement QAOA using Qiskit                    |
| Classical Computing   | Establish a simulated annealing baseline       |
| Visualization         | Explore protein structures in interactive 3D   |
| Analysis              | Compare energy minimization and execution time |

---

## ◈ LIVE APPLICATION

\<div align="center">

### From an HP sequence to a 3D protein structure

\<a href="[https://quantum-protein-folding.vercel.app/](https://quantum-protein-folding.vercel.app/)">
&#x20; \<img src="[https://img.shields.io/badge/OPEN_LIVE_APPLICATION-22D3EE?style=for-the-badge&logo=vercel&logoColor=black](https://img.shields.io/badge/OPEN_LIVE_APPLICATION-22D3EE?style=for-the-badge\&logo=vercel\&logoColor=black)" alt="Open Live Application"/>
\</a>

\<br/>\<br/>

**Experience the complete quantum-classical simulation pipeline.**

\</div>

The deployed application provides an end-to-end simulation experience:

1. Enter a hydrophobic-polar protein sequence.
2. Validate the sequence and inspect residue composition.
3. Execute the hybrid optimization pipeline.
4. Compare classical and quantum-associated energy results.
5. Explore the resulting 3D protein conformation.
6. Analyze energy trajectories and execution performance.

---

## ◈ FEATURES

\<table>
\<tr>
\<td width="50%" valign="top">

### ⚛️ Quantum Optimization

- QUBO formulation
- QUBO-to-Ising conversion
- Pauli Hamiltonian construction
- QAOA execution using Qiskit
- Quantum optimization analysis

\</td>
\<td width="50%" valign="top">

### 🧬 Protein Modeling

- HP sequence validation
- 3D lattice folding
- Hydrophobic contact evaluation
- Self-avoiding conformations
- Folding animation frames

\</td>
\</tr>
\<tr>
\<td width="50%" valign="top">

### 📊 Energy Analytics

- Classical energy metrics
- Quantum-associated energy metrics
- Annealing energy trajectories
- Execution-time comparison
- Simulation history

\</td>
\<td width="50%" valign="top">

### 🌌 Interactive 3D Viewer

- Three-dimensional protein structures
- Hydrophobic and polar residue coloring
- Interactive orbit, zoom, and pan
- Folding animation playback
- Camera reset and auto-rotation

\</td>
\</tr>
\</table>

### Core Capabilities

| Feature           | Description                                                                  |
| ----------------- | ---------------------------------------------------------------------------- |
| Sequence Input    | Real-time H/P validation, residue counts, random generation, copy, and clear |
| Hybrid Simulation | Classical and quantum pipeline execution                                     |
| Energy Comparison | Classical versus quantum-associated energy                                   |
| 3D Visualization  | Interactive protein lattice representation                                   |
| Folding Animation | Playback of backend-generated folding frames                                 |
| Energy Charts     | Simulated annealing energy trajectory                                        |
| Runtime Analysis  | Classical, quantum-stage, and total execution time                           |
| Error Handling    | Network, HTTP, timeout, and invalid-sequence states                          |

---

## ◈ ARCHITECTURE

The application follows a modular architecture connecting the React frontend, FastAPI backend, scientific computing modules, and quantum optimization pipeline.

### System Architecture

```mermaid
flowchart TD
    A["User Input: HP Sequence"] --> B["React 19 Frontend"]
    B --> C["FastAPI REST API"]
    C --> D["Protein Folding Engine"]

    D --> E["3D Lattice Generation"]
    E --> F["Energy Evaluation"]

    F --> G["Classical Optimization"]
    F --> H["Quantum Optimization"]

    G --> I["Simulated Annealing"]

    H --> J["QUBO Formulation"]
    J --> K["Ising Hamiltonian"]
    K --> L["QAOA + Qiskit"]

    I --> M["Simulation Results"]
    L --> M

    M --> N["JSON Response"]
    N --> O["Interactive Dashboard"]

    O --> P["3D Protein Visualization"]
    O --> Q["Energy Analysis"]
    O --> R["Performance Metrics"]

    style A fill:#164e63,stroke:#22d3ee,color:#fff
    style B fill:#1e3a8a,stroke:#38bdf8,color:#fff
    style C fill:#312e81,stroke:#a78bfa,color:#fff
    style G fill:#065f46,stroke:#34d399,color:#fff
    style H fill:#4c1d95,stroke:#a78bfa,color:#fff
    style M fill:#155e75,stroke:#22d3ee,color:#fff
```

### Module Responsibilities

| Module       | Responsibility                                                      |
| ------------ | ------------------------------------------------------------------- |
| `frontend/`  | React dashboard, sequence workspace, results, charts, and 3D viewer |
| `main.py`    | FastAPI application, CORS, and `/simulate` orchestration            |
| `protein/`   | HP validation, 3D lattice folds, energy evaluation, and animation   |
| `quantum/`   | QUBO construction, Ising conversion, Pauli Hamiltonian, and QAOA    |
| `classical/` | Simulated annealing baseline                                        |
| `utils/`     | Execution timing utilities                                          |
| `scripts/`   | Backend smoke testing                                               |
| `tests/`     | QUBO and Ising unit tests                                           |

---

## ◈ TECHNOLOGY STACK

### Frontend

| Technology                  | Role                                     |
| --------------------------- | ---------------------------------------- |
| React 19 + JavaScript (JSX) | Application interface                    |
| Vite 7                      | Development server and production builds |
| Tailwind CSS 4              | Styling and glassmorphism design system  |
| Three.js                    | 3D graphics                              |
| React Three Fiber           | React-based 3D rendering                 |
| Drei                        | 3D visualization utilities               |
| Recharts                    | Energy and comparison charts             |
| Framer Motion               | UI animations                            |
| Lucide React                | Icon library                             |
| Fetch API                   | Backend communication                    |

### Backend

| Technology   | Role                            |
| ------------ | ------------------------------- |
| Python 3.10+ | Scientific computing            |
| FastAPI      | HTTP API and request validation |
| Uvicorn      | ASGI server                     |

### Scientific Computing

| Technology          | Role                                              |
| ------------------- | ------------------------------------------------- |
| NumPy               | Numerical operations and random number generation |
| Qiskit              | Quantum circuit simulation                        |
| Simulated Annealing | Classical optimization baseline                   |
| SparsePauliOp       | Pauli Hamiltonian representation                  |

---

## ◈ QUANTUM OPTIMIZATION PIPELINE

The quantum component explores how protein folding can be represented as a combinatorial optimization problem.

### 01 — QUBO Formulation

The folding problem is formulated as a Quadratic Unconstrained Binary Optimization problem.

[
E(x)=\sum_i Q\_{ii}x_i+
\sum\_{i\<j}Q\_{ij}x_ix_j
]

Where:

- (x_i) represents binary optimization variables.
- (Q\_{ii}) represents linear coefficients.
- (Q\_{ij}) represents quadratic interaction coefficients.

### 02 — Ising Conversion

The binary optimization variables are transformed into spin variables:

[
x_i=\frac{1-Z_i}{2}
]

This allows the optimization problem to be represented using an Ising Hamiltonian.

### 03 — Pauli Hamiltonian

The optimization objective is represented using Pauli operators through Qiskit's `SparsePauliOp`.

### 04 — QAOA Execution

The Quantum Approximate Optimization Algorithm uses alternating cost and mixer operators to explore candidate solutions.

[
|\gamma,\beta\rangle =
U_M(\beta_p)U_C(\gamma_p)\cdots
U_M(\beta_1)U_C(\gamma_1)|+\rangle^{\otimes n}
]

### 05 — Result Analysis

The platform evaluates the outputs and presents energy and execution-time comparisons.

> **Implementation distinction:** Sequences of up to 18 residues use the QUBO → Ising → QAOA path. Longer sequences use a classical-surrogate quantum-associated value rather than an executed QAOA result. The dashboard identifies this distinction instead of presenting surrogate results as actual QAOA execution.

---

## ◈ SCIENTIFIC FOUNDATION

### Hydrophobic-Polar (HP) Model

The HP model simplifies amino acid sequences into two residue classes.

| Symbol | Residue Type | Behavior                                            |
| :----: | ------------ | --------------------------------------------------- |
|    H   | Hydrophobic  | Favors interactions with other hydrophobic residues |
|    P   | Polar        | Represents polar residues                           |

The optimization objective is to maximize non-consecutive hydrophobic contacts.

[
E(S)=-\sum\_{(i,j)\in C(S)}
\delta\_{H_i,H_j}
]

Where:

- (S) represents a protein conformation.
- (C(S)) represents non-consecutive neighboring residue pairs.
- (\delta\_{H_i,H_j}=1) when both residues are hydrophobic, otherwise (0).

Lower energy represents a more favorable conformation under this simplified HP model.

**Scientific limitation:** HP-model lattice energy is not equivalent to experimentally measured protein folding free energy in kcal/mol.

---

## ◈ API REFERENCE

### `POST /simulate`

The backend exposes a simulation endpoint that accepts an HP sequence.

**Request**

```json
{
  "sequence": "HPPH"
}
```

**Response Structure**

```json
{
  "positions": [
    [0, 0, 0],
    [0, -1, 0],
    [0, -1, -1],
    [0, 0, -1]
  ],
  "animation": [],
  "sequence": "HPPH",
  "energy_classical": -1.0,
  "energy_quantum": -0.35,
  "energy_curve": [0, -1, -1, 0],
  "time_classical": 0.0834,
  "time_quantum": 0.0002
}
```

| Field              | Description                                 |
| ------------------ | ------------------------------------------- |
| `sequence`         | Validated and uppercased HP sequence        |
| `positions`        | Best classical fold coordinates             |
| `animation`        | Folding playback frames                     |
| `energy_classical` | Simulated annealing energy                  |
| `energy_quantum`   | QAOA or explicitly labeled surrogate energy |
| `energy_curve`     | Annealing energy trajectory                 |
| `time_classical`   | Classical execution time in seconds         |
| `time_quantum`     | Quantum-stage execution time in seconds     |

**Note:** Invalid sequences return an error object with HTTP 200 under the current implementation. The frontend handles this as an error state.

---

## ◈ PROJECT STRUCTURE

\<details>
\<summary>\<b>📁 Explore the complete repository structure\</b>\</summary>

```text
quantum_protein_folding/
│
├── frontend/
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
├── protein/
│   ├── animation.py
│   ├── energy3d.py
│   ├── lattice3d.py
│   └── sequence.py
│
├── quantum/
│   ├── hamiltonian.py
│   ├── pauli_hamiltonian.py
│   ├── qaoa_advanced.py
│   └── qubo_3d_real.py
│
├── classical/
│   ├── monte_carlo.py
│   └── simulated_annealing.py
│
├── scripts/
│   └── smoke_test.py
│
├── tests/
│   └── test_qubo.py
│
├── utils/
│   └── timer.py
│
├── assets/
│   └── quantum-protein-folding-workflow.svg
│
├── main.py
├── config.py
├── requirements.txt
└── README.md
```

\</details>

---

## ◈ INSTALLATION & LOCAL DEVELOPMENT

### Prerequisites

- Python 3.10+
- Node.js and npm
- Git

### 01. Clone the Repository

```bash
git clone https://github.com/Renu436/quantum_protein_folding.git

cd quantum_protein_folding
```

### 02. Create and Activate Virtual Environment

```bash
python3 -m venv venv

source venv/bin/activate
```

### 03. Install Backend Dependencies

```bash
pip install --upgrade pip

pip install -r requirements.txt
```

### 04. Start FastAPI Server

```bash
uvicorn main:app --reload
```

Backend: `http://127.0.0.1:8000`

Swagger API Documentation: `http://127.0.0.1:8000/docs`

### 05. Install Frontend Dependencies

Open another terminal:

```bash
cd quantum_protein_folding/frontend

npm install
```

### 06. Start Vite Development Server

```bash
npm run dev
```

Frontend: `http://localhost:5173`

### 07. Verify the Application

From the frontend directory:

```bash
npm run build
```

From the repository root, with the backend virtual environment activated:

```bash
python scripts/smoke_test.py
```

### Optional Build Commands

```bash
npm run build
npm run build:local
```

---

## ◈ FUTURE ENHANCEMENTS

The following are planned research and development extensions, not currently implemented features.

- [ ] Benchmark QAOA against classical optimization across sequence sets.
- [ ] Extend quantum optimization to longer protein sequences.
- [ ] Explore noise-aware QAOA.
- [ ] Investigate adaptive circuit depth.
- [ ] Explore IBM Quantum Runtime integration.
- [ ] Develop energy-landscape visualization.
- [ ] Introduce persistent experiment history.
- [ ] Explore alternative lattice geometries.
- [ ] Investigate richer protein energy functions.

---

## ◈ REFERENCES & LEARNING RESOURCES

| Resource            | Documentation                                                            |
| ------------------- | ------------------------------------------------------------------------ |
| Qiskit              | [Official Documentation](https://docs.quantum.ibm.com/)                  |
| Qiskit Optimization | [Documentation](https://qiskit-community.github.io/qiskit-optimization/) |
| IBM Quantum         | [Learning Platform](https://quantum.cloud.ibm.com/learning)              |
| FastAPI             | [Documentation](https://fastapi.tiangolo.com/)                           |
| React Three Fiber   | [Documentation](https://r3f.docs.pmnd.rs/)                               |
| Recharts            | [Documentation](https://recharts.org/)                                   |
| NumPy               | [Documentation](https://numpy.org/doc/)                                  |

---

## ◈ CONNECT & EXPLORE

\<div align="center">

### Exploring the Intersection of Biology and Quantum Computing

*Building intelligent systems. Exploring possibilities. Connecting ideas.*

\<br/>

\<a href="[https://quantum-protein-folding.vercel.app/](https://quantum-protein-folding.vercel.app/)">
&#x20; \<img src="[https://img.shields.io/badge/🚀\_TRY_LIVE_SIMULATION-0891B2?style=for-the-badge&logo=vercel&logoColor=white](https://img.shields.io/badge/🚀_TRY_LIVE_SIMULATION-0891B2?style=for-the-badge\&logo=vercel\&logoColor=white)" alt="Live Simulation"/>
\</a>

\<a href="[https://github.com/Renu436/quantum_protein_folding](https://github.com/Renu436/quantum_protein_folding)">
&#x20; \<img src="[https://img.shields.io/badge/EXPLORE_SOURCE_CODE-181717?style=for-the-badge&logo=github&logoColor=white](https://img.shields.io/badge/EXPLORE_SOURCE_CODE-181717?style=for-the-badge\&logo=github\&logoColor=white)" alt="Source Code"/>
\</a>

\<br/>\<br/>

\<a href="[https://github.com/Renu436](https://github.com/Renu436)">   \<img src="[https://img.shields.io/badge/GitHub-Renuka_Maddineni-181717?style=flat-square&logo=github](https://img.shields.io/badge/GitHub-Renuka_Maddineni-181717?style=flat-square\&logo=github)" alt="GitHub"/> \</a>

\<a href="[https://www.linkedin.com/in/renuka-maddineni/](https://www.linkedin.com/in/renuka-maddineni/)">   \<img src="[https://img.shields.io/badge/LinkedIn-Connect-0A66C2?style=flat-square&logo=linkedin](https://img.shields.io/badge/LinkedIn-Connect-0A66C2?style=flat-square\&logo=linkedin)" alt="LinkedIn"/> \</a>

\<br/>\<br/>

\<img src="[https://komarev.com/ghpvc/?username=Renu436&label=README%20VIEWS&color=0891b2&style=flat-square](https://komarev.com/ghpvc/?username=Renu436\&label=README%20VIEWS\&color=0891b2\&style=flat-square)" alt="README views"/>

\<br/>\<br/>

**MADDINENI RENUKA CHOWDARY**

*Model the Structure. Optimize the Energy. Explore the Quantum Future.*

\</div>
