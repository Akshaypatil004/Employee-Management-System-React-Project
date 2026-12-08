const employees = [
  {
    id: 1,
    email: "employee1@gmail.com",
    password: "123",
    tasks: [
      {
        active: true,
        newTask: false,
        completed: false,
        failed: false,
        taskTitle: "Develop Login API",
        taskDescription: "Create a REST API for employee login using Spring Boot.",
        taskDate: "2026-12-08",
        category: "Development"
      },
      {
        active: false,
        newTask: false,
        completed: true,
        failed: false,
        taskTitle: "Design Database Schema",
        taskDescription: "Create database tables for employee management.",
        taskDate: "2026-12-05",
        category: "Database"
      },
      {
        active: false,
        newTask: true,
        completed: false,
        failed: false,
        taskTitle: "Implement JWT Authentication",
        taskDescription: "Implement JWT-based authentication and authorization.",
        taskDate: "2026-12-10",
        category: "Development"
      },
      {
        active: false,
        newTask: false,
        completed: false,
        failed: true,
        taskTitle: "Fix API Response Issue",
        taskDescription: "Resolve incorrect status codes returned by the employee API.",
        taskDate: "2026-12-04",
        category: "Bug Fixing"
      },
      {
        active: true,
        newTask: false,
        completed: false,
        failed: false,
        taskTitle: "Write Unit Tests",
        taskDescription: "Write unit tests for employee service methods.",
        taskDate: "2026-12-09",
        category: "Testing"
      }
    ]
  },
  {
    id: 2,
    email: "employee2@gmail.com",
    password: "123",
    tasks: [
      {
        active: true,
        newTask: false,
        completed: false,
        failed: false,
        taskTitle: "Build Dashboard UI",
        taskDescription: "Develop a responsive employee dashboard using React.",
        taskDate: "2026-12-08",
        category: "Design"
      },
      {
        active: false,
        newTask: false,
        completed: true,
        failed: false,
        taskTitle: "Create Navigation Bar",
        taskDescription: "Design and implement the dashboard navigation bar.",
        taskDate: "2026-12-06",
        category: "Design"
      },
      {
        active: false,
        newTask: true,
        completed: false,
        failed: false,
        taskTitle: "Create Profile Page",
        taskDescription: "Build an employee profile page with editable information.",
        taskDate: "2026-12-11",
        category: "Development"
      },
      {
        active: false,
        newTask: false,
        completed: false,
        failed: true,
        taskTitle: "Fix Mobile Layout",
        taskDescription: "Resolve responsive layout issues on mobile devices.",
        taskDate: "2026-12-03",
        category: "Bug Fixing"
      }
    ]
  },
  {
    id: 3,
    email: "employee3@gmail.com",
    password: "123",
    tasks: [
      {
        active: true,
        newTask: false,
        completed: false,
        failed: false,
        taskTitle: "Integrate Payment API",
        taskDescription: "Integrate the payment gateway with the backend application.",
        taskDate: "2026-12-08",
        category: "Development"
      },
      {
        active: false,
        newTask: false,
        completed: true,
        failed: false,
        taskTitle: "Research Payment Gateways",
        taskDescription: "Compare available payment gateway solutions.",
        taskDate: "2026-12-05",
        category: "Research"
      },
      {
        active: false,
        newTask: true,
        completed: false,
        failed: false,
        taskTitle: "Prepare API Documentation",
        taskDescription: "Document payment API endpoints and request responses.",
        taskDate: "2026-12-12",
        category: "Documentation"
      },
      {
        active: false,
        newTask: false,
        completed: true,
        failed: false,
        taskTitle: "Validate Payment Requests",
        taskDescription: "Implement request validation for payment transactions.",
        taskDate: "2026-12-07",
        category: "Testing"
      },
      {
        active: true,
        newTask: false,
        completed: false,
        failed: false,
        taskTitle: "Handle Payment Errors",
        taskDescription: "Implement proper exception handling for failed transactions.",
        taskDate: "2026-12-09",
        category: "Development"
      },
      {
        active: false,
        newTask: false,
        completed: false,
        failed: true,
        taskTitle: "Fix Transaction Timeout",
        taskDescription: "Investigate and resolve payment transaction timeout issues.",
        taskDate: "2026-12-02",
        category: "Bug Fixing"
      }
    ]
  },
  {
    id: 4,
    email: "employee4@gmail.com",
    password: "123",
    tasks: [
      {
        active: true,
        newTask: false,
        completed: false,
        failed: false,
        taskTitle: "Perform API Testing",
        taskDescription: "Test all employee management REST API endpoints.",
        taskDate: "2026-12-08",
        category: "Testing"
      },
      {
        active: false,
        newTask: false,
        completed: true,
        failed: false,
        taskTitle: "Prepare Test Cases",
        taskDescription: "Create test cases for employee registration and login.",
        taskDate: "2026-12-05",
        category: "Testing"
      },
      {
        active: false,
        newTask: true,
        completed: false,
        failed: false,
        taskTitle: "Test Authentication",
        taskDescription: "Verify authentication and role-based authorization.",
        taskDate: "2026-12-10",
        category: "Testing"
      },
      {
        active: false,
        newTask: false,
        completed: false,
        failed: true,
        taskTitle: "Validate Error Messages",
        taskDescription: "Fix inconsistent error messages in API responses.",
        taskDate: "2026-12-04",
        category: "Bug Fixing"
      }
    ]
  },
  {
    id: 5,
    email: "employee5@gmail.com",
    password: "123",
    tasks: [
      {
        active: true,
        newTask: false,
        completed: false,
        failed: false,
        taskTitle: "Optimize SQL Queries",
        taskDescription: "Analyze and optimize slow database queries.",
        taskDate: "2026-12-08",
        category: "Database"
      },
      {
        active: false,
        newTask: false,
        completed: true,
        failed: false,
        taskTitle: "Create Database Backup",
        taskDescription: "Create a backup of the employee management database.",
        taskDate: "2026-12-06",
        category: "Database"
      },
      {
        active: false,
        newTask: true,
        completed: false,
        failed: false,
        taskTitle: "Implement Database Indexes",
        taskDescription: "Add indexes to frequently queried database columns.",
        taskDate: "2026-12-11",
        category: "Database"
      },
      {
        active: false,
        newTask: false,
        completed: false,
        failed: true,
        taskTitle: "Resolve Connection Pool Issue",
        taskDescription: "Investigate database connection pool exhaustion.",
        taskDate: "2026-12-03",
        category: "Bug Fixing"
      },
      {
        active: true,
        newTask: false,
        completed: false,
        failed: false,
        taskTitle: "Generate Performance Report",
        taskDescription: "Prepare a report on database query performance.",
        taskDate: "2026-12-09",
        category: "Documentation"
      },
      {
        active: false,
        newTask: true,
        completed: false,
        failed: false,
        taskTitle: "Review Database Security",
        taskDescription: "Review database access permissions and security configurations.",
        taskDate: "2026-12-12",
        category: "Security"
      }
    ]
  }
];

const admin = [
  {
    id: 1,
    email: "admin@gmail.com",
    password: "123"
  }
];

export const setLocalStorage = ()=>{
    localStorage.setItem('employees',JSON.stringify(employees))
    localStorage.setItem('admin',JSON.stringify(admin))
}

export const getLocalStorage = ()=>{
    const employees = JSON.parse(localStorage.getItem('employees'));
    const admin = JSON.parse(localStorage.getItem('admin'));
}