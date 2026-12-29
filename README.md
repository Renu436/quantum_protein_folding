<p align="center">
  <img src="assets/quantum-protein-folding-workflow.svg" alt="Quantum Protein Folding: Hybrid Quantum-Classical Optimization Pipeline" width="100%" />
</p>

 <div align="center">

# 🧬 QUANTUM PROTEIN FOLDING

### Hybrid Quantum-Classical 3D Protein Folding Using HP Model and QAOA

**Exploring the intersection of Quantum Computing, Computational Biology, and Optimization.**

<p>
  <img src="https://img.shields.io/badge/Quantum_Computing-QAOA-8B5CF6?style=for-the-badge&logo=atom&logoColor=white" />
  <img src="https://img.shields.io/badge/Protein_Folding-3D-06B6D4?style=for-the-badge" />
  <img src="https://img.shields.io/badge/Optimization-Hybrid-10B981?style=for-the-badge" />
  <img src="https://img.shields.io/badge/Research-Project-F59E0B?style=for-the-badge" />
</p>

<p>
  <a href="https://github.com/Renu436/quantum_protein_folding">
    <img src="https://img.shields.io/badge/GitHub-Repository-181717?style=flat&logo=github" />
  </a>
  <img src="https://img.shields.io/badge/Python-3.10%2B-3776AB?style=flat&logo=python&logoColor=white" />
  <img src="https://img.shields.io/badge/React-Vite-61DAFB?style=flat&logo=react&logoColor=black" />
  <img src="https://img.shields.io/badge/Qiskit-Quantum_Computing-6929C4?style=flat&logo=qiskit&logoColor=white" />
</p>

<br/>

<img src="https://capsule-render.vercel.app/api?type=rect&color=0:080B1A,50:172554,100:312E81&height=3" width="100%" />

**From amino acid sequences to optimized 3D structures — powered by hybrid quantum-classical optimization.**

</div>

---

## ◈ Overview

**Quantum Protein Folding** is a research-oriented computational project that explores the application of quantum optimization techniques to the protein folding problem.

The system uses the **Hydrophobic-Polar (HP) model** to represent protein sequences and formulates the folding process as an optimization problem.

By integrating the **Quantum Approximate Optimization Algorithm (QAOA)** with classical optimization techniques, the project investigates how quantum-inspired approaches can contribute to finding low-energy protein conformations.

The platform combines scientific computation, quantum algorithms, backend services, and interactive 3D visualization into a unified application.

### Research Objectives

- Model protein folding using the 3D HP lattice model.
- Formulate protein conformations as combinatorial optimization problems.
- Implement QAOA using Qiskit.
- Compare quantum and classical optimization approaches.
- Analyze energy minimization and solution quality.
- Visualize optimized protein conformations in 3D.

---

## ◈ Scientific Foundation

### 01. Hydrophobic-Polar (HP) Model

The HP model simplifies protein sequences into two residue types:

| Symbol | Residue | Behavior |
|:---:|---|---|
| H | Hydrophobic | Tends to form contacts with other hydrophobic residues |
| P | Polar | Represents polar residues |

The objective is to identify a valid protein conformation that maximizes non-consecutive hydrophobic interactions.

The energy function is:

\[
E(S)=-\sum_{(i,j)\in C(S)}\delta_{H_i,H_j}
\]

Where:

- \(S\) represents a protein conformation.
- \(C(S)\) represents non-consecutive neighboring residue pairs.
- \(\delta_{H_i,H_j}=1\) when both residues are hydrophobic.
- Lower energy corresponds to a more favorable HP-model conformation.

### 02. Quantum Approximate Optimization Algorithm

QAOA is a hybrid quantum-classical algorithm designed for combinatorial optimization.

The implementation explores:

- Binary optimization variable encoding.
- Cost Hamiltonian construction.
- Mixer Hamiltonian construction.
- Parameterized quantum circuits.
- Measurement and objective evaluation.
- Classical parameter optimization.

The QAOA state is represented as:

\[
|\gamma,\beta\rangle =
U_M(\beta_p)U_C(\gamma_p)\cdots
U_M(\beta_1)U_C(\gamma_1)|+\rangle^{\otimes n}
\]

The algorithm iteratively optimizes the circuit parameters to search for low-energy solutions.

### 03. Hybrid Optimization

The project combines quantum and classical computation:

1. Generate the protein sequence.
2. Construct the HP lattice optimization problem.
3. Encode the optimization problem.
4. Execute QAOA or a quantum simulator.
5. Evaluate candidate conformations.
6. Apply classical refinement and validation.
7. Compare the resulting energies.

---

## ◈ System Architecture

<div align="center">

```mermaid
flowchart TD
    A["React + Vite Frontend"] --> B["FastAPI Backend"]
    B --> C["Protein Sequence Processor"]
    C --> D["3D HP Model"]
    D --> E["Optimization Formulation"]
    E --> F["QAOA Quantum Module"]
    E --> G["Classical Optimization"]
    F --> H["Solution Evaluation"]
    G --> H
    H --> I["Energy & Performance Analysis"]
    I --> J["3D Protein Visualization"]
    J --> A

    style A fill:#172554,stroke:#38BDF8,color:#fff
    style F fill:#312E81,stroke:#A78BFA,color:#fff
    style G fill:#064E3B,stroke:#34D399,color:#fff
    style J fill:#164E63,stroke:#22D3EE,color:#fff
```

</div>

### Architecture Components

| Module | Responsibility |
|---|---|
| Frontend | User interaction and visualization |
| FastAPI | API endpoints and orchestration |
| Protein | Sequence processing and HP modeling |
| Quantum | QAOA formulation and execution |
| Classical | Classical optimization algorithms |
| Utils | Shared utilities and validation |
| Scripts | Experiment execution and analysis |
| Tests | Unit and integration testing |

---

## ◈ Technology Stack

<div align="center">

### Frontend

<img src="https://skillicons.dev/icons?i=react,typescript,vite,tailwind" />

### Backend & Scientific Computing

<img src="https://skillicons.dev/icons?i=python,fastapi" />

### Quantum Computing

<img src="https://img.shields.io/badge/Qiskit-6929C4?style=for-the-badge&logo=qiskit&logoColor=white" />
<img src="https://img.shields.io/badge/Qiskit_Optimization-5B2C91?style=for-the-badge" />
<img src="https://img.shields.io/badge/DOcplex-052FAD?style=for-the-badge" />

### Scientific Libraries

<img src="https://img.shields.io/badge/NumPy-013243?style=for-the-badge&logo=numpy&logoColor=white" />
<img src="https://img.shields.io/badge/NetworkX-143?style=for-the-badge&logo=networkx&logoColor=white" />
<img src="https://img.shields.io/badge/Matplotlib-11557C?style=for-the-badge" />

</div>

---

## ◈ Project Structure

```text
quantum_protein_folding/
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── visualization/
│   │   ├── services/
│   │   └── App.jsx
│   ├── public/
│   └── package.json
│
├── protein/
│   ├── hp_model.py
│   ├── sequence.py
│   ├── lattice.py
│   └── energy.py
│
├── quantum/
│   ├── qaoa.py
│   ├── circuit.py
│   ├── optimizer.py
│   └── simulator.py
│
├── classical/
│   ├── optimizer.py
│   ├── simulated_annealing.py
│   └── baseline.py
│
├── scripts/
│   ├── run_experiment.py
│   └── benchmark.py
│
├── tests/
│   ├── test_hp_model.py
│   ├── test_quantum.py
│   └── test_classical.py
│
├── utils/
│   ├── metrics.py
│   └── validation.py
│
├── main.py
├── config.py
├── requirements.txt
└── README.md
```

---

## ◈ Optimization Pipeline

<div align="center">

```mermaid
flowchart LR
    A["Input Sequence"] --> B["HP Encoding"]
    B --> C["3D Lattice"]
    C --> D["Energy Function"]
    D --> E["QUBO / Ising"]
    E --> F["QAOA"]
    E --> G["Classical Solver"]
    F --> H["Compare Results"]
    G --> H
    H --> I["3D Visualization"]
```

</div>

### Optimization Approaches

**Quantum Optimization**
- QAOA-based solution search.
- Parameterized circuit execution.
- Quantum simulation.
- Expected energy evaluation.

**Classical Optimization**
- Baseline optimization.
- Simulated annealing.
- Constraint validation.
- Energy minimization.

**Important:** Quantum and classical methods are evaluated under comparable problem constraints. QAOA is an experimental optimization approach here, not a guarantee of quantum advantage or biologically accurate protein structures.

---

## ◈ Visualization & Results

The platform is designed to provide an interactive view of the protein folding process.

### Visualization Capabilities

- 3D lattice-based protein representation.
- Hydrophobic and polar residue differentiation.
- Protein chain connectivity.
- Hydrophobic interaction visualization.
- Optimized conformation rendering.
- Energy and optimization comparison.

### Performance Analysis

The experimental evaluation focuses on:

| Metric | Purpose |
|---|---|
| Final Energy | Measures the quality of the conformation |
| Validity | Checks lattice and chain constraints |
| Runtime | Measures optimization time |
| QAOA Parameters | Tracks circuit optimization |
| Classical Energy | Establishes a baseline |
| Solution Quality | Compares valid candidate solutions |

*Actual experimental measurements and plots will be added as the implementation and benchmark experiments are completed.*

---

## ◈ Installation & Setup

### Prerequisites

- Python 3.10+
- Node.js 18+
- npm
- Git

### 01. Clone Repository

```bash
git clone https://github.com/Renu436/quantum_protein_folding.git

cd quantum_protein_folding
```

### 02. Create Python Environment

```bash
python3 -m venv venv

source venv/bin/activate
```

### 03. Install Backend Dependencies

```bash
pip install --upgrade pip

pip install -r requirements.txt
```

### 04. Start Backend

```bash
uvicorn main:app --reload
```

Backend:

```text
http://127.0.0.1:8000
```

API Documentation:

```text
http://127.0.0.1:8000/docs
```

### 05. Start Frontend

Open another terminal:

```bash
cd frontend

npm install

npm run dev
```

Frontend:

```text
http://localhost:5173
```

### 06. Configure the Backend API URL

The frontend reads its backend URL from the `VITE_API_BASE_URL` environment
variable at build time and falls back to `http://127.0.0.1:8000` only when the
variable is absent (local development).

```bash
cd frontend

cp .env.example .env      # local override, never committed
npm run dev
```

Production builds fail deliberately when no API URL is configured, so a bundle
can never silently ship the localhost fallback. Vercel deployment: open the
project → Settings → Environment Variables → add
`VITE_API_BASE_URL = https://quantum-protein-folding-api.onrender.com` for
Production (and Preview if desired) → redeploy. To build a production bundle
that intentionally targets the local backend, run `npm run build:local`.


---

## ◈ Research Roadmap

- [x] Define project concept and research direction
- [x] Select HP model and QAOA approach
- [ ] Implement 3D HP lattice representation
- [ ] Develop protein energy evaluation
- [ ] Formulate constrained optimization problem
- [ ] Implement QAOA with Qiskit
- [ ] Implement classical optimization baselines
- [ ] Develop FastAPI backend
- [ ] Build interactive React frontend
- [ ] Integrate 3D protein visualization
- [ ] Conduct comparative experiments
- [ ] Analyze optimization performance
- [ ] Explore IBM Quantum Runtime integration

---

## ◈ Future Research Directions

**Quantum Computing**
- IBM Quantum hardware integration.
- Noise-aware QAOA.
- Adaptive circuit depth.
- Improved optimization strategies.

**Computational Biology**
- Larger HP sequences.
- Alternative lattice representations.
- More sophisticated energy functions.
- Exploration of biologically informed constraints.

**Visualization & Platform**
- Three.js-based molecular visualization.
- Interactive optimization tracking.
- Experiment history and benchmarking.
- Cloud-based research deployment.

---

## ◈ References & Learning Resources

- [Qiskit Documentation](https://docs.quantum.ibm.com/)
- [Qiskit Optimization](https://qiskit-community.github.io/qiskit-optimization/)
- [IBM Quantum Learning](https://quantum.cloud.ibm.com/learning)
- [FastAPI Documentation](https://fastapi.tiangolo.com/)
- [NetworkX Documentation](https://networkx.org/documentation/stable/)
- [NumPy Documentation](https://numpy.org/doc/)

---

<div align="center">

## ◈ Built at the Intersection of Biology & Quantum Computing

*Exploring how quantum algorithms can approach complex biological optimization problems.*

<br/>

**Developed by Maddineni Renuka Chowdary**

<a href="https://github.com/Renu436">GitHub</a>
&nbsp; · &nbsp;
<a href="https://www.linkedin.com/in/renuka-maddineni/">LinkedIn</a>

<br/><br/>

<img src="https://capsule-render.vercel.app/api?type=waving&color=0:312E81,50:172554,100:080B1A&height=100&section=footer" width="100%" />

</div>
