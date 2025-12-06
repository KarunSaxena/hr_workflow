# HR Workflow Designer

A visual tool for designing and testing HR processes, built with React Flow.

## Overview

This project demonstrates a node-based editor where users can drag, drop, and configure workflow steps. It includes a simulation engine to validate the logic (cycles, dead ends) and visualize the execution flow.

## Key Features

- **Canvas**: Full drag-and-drop support with React Flow.
- **Custom Nodes**: 5 distinct node types (Start, Task, Approval, Automated, End) with custom styling.
- **Dynamic Forms**: Configuration panels that adapt to the selected node type.
- **Simulation**: A mock backend that traverses the graph and returns an execution log.

## Tech Stack

- **Frontend**: React, TypeScript, Vite
- **Workflow Engine**: React Flow
- **Styling**: Tailwind CSS
- **Forms**: React Hook Form
- **Icons**: Lucide React

## Getting Started

1.  **Install Dependencies**:
    ```bash
    npm install
    ```

2.  **Run Development Server**:
    ```bash
    npm run dev
    ```

3.  **Open Application**:
    Navigate to `http://localhost:5173` in your browser.

## Architecture

The project follows a modular architecture:

- `src/components/canvas`: Contains the main `WorkflowCanvas` and React Flow setup.
- `src/components/nodes`: Custom node components (`StartNode`, `TaskNode`, etc.).
- `src/components/forms`: Configuration forms for each node type.
- `src/services/api`: Mock API services for automation actions and simulation logic.
- `src/hooks`: Custom hooks for state management (leveraging React Flow's internal state).

## Design Decisions

- **State Management**: I used a global `WorkflowContext` to avoid prop drilling. This makes the graph state accessible to the Sidebar and Simulation panels easily.
- **React Flow**: It handles the complex SVG math for us. I focused on building the custom node logic and the simulation engine.
- **Mock API**: The simulation is async to mimic a real backend. It validates the graph structure (e.g., checking for cycles) before "executing" it.
