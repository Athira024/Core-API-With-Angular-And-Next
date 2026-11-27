# Core API with Angular & Next.js

A full-stack project demonstrating an **ASP.NET Core Web API** backend integrated with two separate modern frontend applications (**Angular** and **Next.js**), organized across dedicated Git branches within a single repository.

---

## Branch Architecture

| Branch | Stack | Description |
| :--- | :--- | :--- |
| **`master`** *(default)* | ASP.NET Core Web API | Backend RESTful API, business logic, and data access layer |
| **`main`** | Angular | Angular frontend application integrated with the .NET Core API |
| **`next-main`** | Next.js | Next.js frontend application integrated with the same .NET Core API |

---

## Tech Stack

* **Backend (`master`):** C#, ASP.NET Core Web API, Entity Framework Core, SQL Server
* **Frontend 1 (`main`):** Angular, TypeScript, HTML5, CSS3 / Bootstrap
* **Frontend 2 (`next-main`):** Next.js, React, TypeScript / JavaScript, CSS

---

## Getting Started

### Prerequisites

* [.NET SDK](https://dotnet.microsoft.com/download) (8.0 or later)
* [Node.js](https://nodejs.org/) (LTS version recommended)
* [Angular CLI](https://angular.dev/tools/cli) (`npm install -g @angular/cli`) — *for the `main` branch*
* SQL Server / LocalDB

---

