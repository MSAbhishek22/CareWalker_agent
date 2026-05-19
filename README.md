<div align="center">

# 🧬 CareWalker
**Graph-Native Healthcare. Powered by Jac.**

[![JacHacks Spring](https://img.shields.io/badge/JacHacks-Spring_Submission-FF9933?style=for-the-badge&logo=hackaday&logoColor=white)](https://devpost.com)
[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](#)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](#)
[![JavaScript](https://img.shields.io/badge/JavaScript-323330?style=for-the-badge&logo=javascript&logoColor=F7DF1E)](#)

<img src="thumbnail.png" alt="CareWalker Dashboard" width="800" style="border-radius:15px; box-shadow: 0 10px 30px rgba(0,0,0,0.5); margin: 20px 0;">

*An Agentic AI Platform designed to proactively monitor post-discharge patients via natural language.*

---

</div>

## 📖 The Story: Why We Built This

**1 in 5 patients in India is readmitted within 30 days of discharge.** 

Why? It’s almost never because the surgery failed or the medicine didn’t work. It’s because the moment a patient leaves a Tier-2 or Tier-3 clinic, communication stops. Doctors have 100+ daily OPD patients and physically cannot follow up with every discharged individual.

When a 60-year-old diabetic patient experiences mild dizziness 4 days after discharge, they brush it off. By day 6, it becomes a severe cardiac event. A simple 30-second check-in could have prevented this.

> **CareWalker changes the paradigm from passive recovery to *proactive agentic care*.**

---

## 🚀 What is CareWalker?

CareWalker is a **Graph-Native Agentic Healthcare Platform** built with **Jaclang**. 

Instead of treating an AI as a static chatbot, CareWalker leverages Jac's unique architecture to **spawn a dedicated digital agent ("Walker")** for every single patient upon discharge. 

These Walkers autonomously traverse a personalized **Care Graph** *(Diagnosis Nodes → Medication Nodes → Symptoms Nodes → Risk Thresholds)* daily. They check in with patients via natural language, evaluate their responses using `by_llm()`, and calculate clinical risk drift.

If the LLM detects critical symptoms (e.g., *"I feel a tightness in my chest"*), the Walker immediately halts traversing the stable graph, triggers a high-priority alert to the doctor's dashboard, and recommends a clinical review.

---

## 🛠️ Technical Implementation

### 1. The Power of `by_llm()`
Traditional chatbots rely on brittle keywords. CareWalker uses Jac's native `by_llm()` capabilities to contextually evaluate plain-language inputs. When a patient says "My head is spinning", the LLM natively maps this to the clinical node `[Dizziness / Fall Risk]`.

### 2. Graph-Native Architecture
Healthcare is not linear; it is a complex web of interconnected symptoms and medications. By using Jac, we mapped patient recovery pathways entirely as Nodes and Edges. The Agent doesn't just read a prompt—it physically walks the graph based on real-time data.

### 3. Premium Interactive Dashboard MVP
We built a highly responsive, Glassmorphism 3D Holographic UI using Vanilla JavaScript and CSS. 
* **Dynamic Patient Switching:** The Sandbox allows doctors to click through active patients and view the exact state of their Walker.
* **Real-time Alerting:** Live evaluation engines simulate the Walker triggering clinical reviews.
* **Zero Backend Mockup:** The entire demo is fully autonomous in the browser, specifically optimized for a flawless 3-minute hackathon pitch.

---

## 💻 How to Run the Demo Locally

Since this is an MVP designed for immediate visual interaction:

1. **Clone this repository:**
   ```bash
   git clone https://github.com/MSAbhishek22/CareWalker_agent.git
   ```
2. **Navigate to the project directory:**
   ```bash
   cd CareWalker_agent
   ```
3. **Run a local HTTP Server:**
   ```bash
   python -m http.server 8000
   ```
4. **Open your browser and navigate to:**
   ```
   http://localhost:8000
   ```

---

<div align="center">
  <h3>🎯 The Impact</h3>
  <p>CareWalker is not just code; it's a lifeline. By automating post-discharge follow-ups with intelligent, empathetic agents, we can dramatically reduce readmission rates, ease the burden on overworked healthcare professionals, and ensure that no patient ever falls through the cracks of the medical system again.</p>
  <br>
  <b>Built with ❤️ for JacHacks Spring.</b>
</div>
