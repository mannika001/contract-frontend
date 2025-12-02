# AI Contract Generator — Frontend

A React-based user interface that allows users to generate legally structured contracts using an AI model. The frontend provides a clean form, auto-navigation, loading state, and a document viewer with a download option.

---

## Getting Started

Follow these instructions to set up and run the frontend locally.

---

### Prerequisites

Ensure the following are installed on your machine:

- **Node.js & npm**  
  Required to run the React app.

- **Backend Server Running**  
  The frontend needs a backend API at:  
  `http://localhost:5000/api/contract`

- **Libraries Used:**  
  - **React Hot Toast** – For notifications  
  - **docx** – Convert generated contract into a downloadable `.docx` file  
  - **FileSaver.js** – Save files locally  

---

### Installing

Clone the repository and install dependencies:

```bash
npm install
npm start

### Sample Report

You can download a sample contract in Word format [here](./contract%20(2).docx)