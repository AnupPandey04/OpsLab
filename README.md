# OpsLab

An interactive DevOps practice workspace for the INT378 practical exam. Rehearse AWS configuration, edit project files, simulate commands, diagnose failed builds, and prepare for the viva without provisioning cloud resources.

## Run locally

Install Node.js 22.12 or later and Python 3. From the repository root, start a local web server.

```sh
python -m http.server 8000 --bind 127.0.0.1 --directory dist
```

On Windows you can use `py` in place of `python`. On macOS or Linux you can use `python3`. Open [OpsLab on localhost](http://127.0.0.1:8000/). There are no npm dependencies, cloud credentials or build steps. Node.js is only used for the tests.

## Practice

Open **Practicals** and select a lab. Try the simulator, open **Hint** when needed, and compare your work with **Solution**. Use **Rehearse** to write the procedure from memory and check short answers. **Related viva** shows oral exam questions for that practical.

| Practical | Workflow |
| --- | --- |
| 01 · EC2 web hosting | Select an AMI, configure network access, connect over SSH and serve a page |
| 02 · IAM | Assign MFA, configure a role and test permissions |
| 03 · CloudFormation | Validate a template, review a change set and practice rollback |
| 04 · Docker | Build, run, tag, push, pull and manage a container |
| 05 · Terraform | Initialize, plan, apply, inspect state, update and destroy |
| 06 · Jenkins | Configure a GitHub webhook, investigate test failures and deploy a passing build |
| 07 · DevSecOps | Bind a training credential and evaluate source and image scan reports |
| 08 · Prometheus | Scrape Node Exporter, query metrics and test alert transitions |
| 09 · Grafana | Connect a data source, choose visualizations and build a dashboard |
| 10 · Lambda | Test a handler with direct and API Gateway events and inspect logs |
| 11 · AWS costs | Compare sample bills, estimate savings and configure a budget |

**Viva** includes 180 answered questions across six units, a review queue and randomized 12-question mock exams. **Progress** tracks simulations, self-assessed readiness, 33 recall checks and viva ratings separately.

## Simulation boundaries

- The screens use local data and simplified checks for the provided commands and templates. They do not execute shell commands, contact AWS or run builds. Some valid alternatives may fall outside the supported exercise.
- Running examples outside the simulator can change real systems and incur charges. Use fictional data in the editors and keep credentials out of the project.
- Notes and progress use browser local storage for the current origin. A local copy starts with separate progress. Clearing site data removes that browser's work.
- The static files contain no access control. Keep the server bound to localhost or use private hosting with authentication.

## Tests

```sh
node check.mjs
node exam-check.mjs
```

The checks exercise the 41 simulated steps, invalid inputs, recovery, restored state, practical content, recall answers and balanced viva selections.

## Project layout

- `dist/` contains the editable HTML, CSS, JavaScript and local assets served directly by the browser.
- `dist/model.js` defines the simulated workflows and checks.
- `dist/screens.js` and `dist/sim.js` implement the tool screens and interactions.
- `dist/exam.js`, `dist/practicals.js` and `dist/questions.js` contain the study interface and exam material.
- `dist/fonts/` includes Inter and DM Mono with their respective Open Font License files.
