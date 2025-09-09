
const employees = [
  {
    "id": 1,
    "firstName": "Aarav",
    "email": "employee1@example.com",
    "password": "123",
    "taskCount": {
      "active": 2,
      "newTask": 1,
      "completed": 1,
      "failed": 0
    },
    "tasks": [
      {
        "taskTitle": "Fix login bug",
        "taskDescription": "Resolve issue where users cannot log in with correct credentials.",
        "taskDate": "2025-09-06",
        "category": "Development",
        "active": true,
        "newTask": true,
        "completed": false,
        "failed": false
      },
      {
        "taskTitle": "Write API documentation",
        "taskDescription": "Document the authentication and user APIs for the new release.",
        "taskDate": "2025-09-08",
        "category": "Documentation",
        "active": false,
        "newTask": false,
        "completed": true,
        "failed": false
      },
      {
        "taskTitle": "Team meeting",
        "taskDescription": "Discuss sprint goals with the product team.",
        "taskDate": "2025-09-07",
        "category": "Meeting",
        "active": true,
        "newTask": false,
        "completed": false,
        "failed": false
      }
    ]
  },
  {
    "id": 2,
    "firstName": "Vivaan",
    "email": "employee2@example.com",
    "password": "123",
    "taskCount": {
      "active": 2,
      "newTask": 2,
      "completed": 1,
      "failed": 1
    },
    "tasks": [
      {
        "taskTitle": "Test payment gateway",
        "taskDescription": "Run regression tests on PayPal and Stripe integration.",
        "taskDate": "2025-09-09",
        "category": "Testing",
        "active": true,
        "newTask": true,
        "completed": false,
        "failed": false
      },
      {
        "taskTitle": "Fix UI alignment",
        "taskDescription": "Correct the misaligned buttons on the settings page.",
        "taskDate": "2025-09-10",
        "category": "Development",
        "active": false,
        "newTask": false,
        "completed": true,
        "failed": false
      },
      {
        "taskTitle": "Database backup",
        "taskDescription": "Schedule and verify weekly database backup.",
        "taskDate": "2025-09-11",
        "category": "Maintenance",
        "active": false,
        "newTask": false,
        "completed": false,
        "failed": true
      },
      {
        "taskTitle": "Code review",
        "taskDescription": "Review pull requests from frontend team.",
        "taskDate": "2025-09-12",
        "category": "Development",
        "active": true,
        "newTask": true,
        "completed": false,
        "failed": false
      }
    ]
  },
  {
    "id": 3,
    "firstName": "Ishaan",
    "email": "employee3@example.com",
    "password": "123",
    "taskCount": {
      "active": 2,
      "newTask": 1,
      "completed": 1,
      "failed": 0
    },
    "tasks": [
      {
        "taskTitle": "Prepare sprint report",
        "taskDescription": "Summarize progress and blockers for sprint demo.",
        "taskDate": "2025-09-13",
        "category": "Documentation",
        "active": true,
        "newTask": true,
        "completed": false,
        "failed": false
      },
      {
        "taskTitle": "Update dependencies",
        "taskDescription": "Upgrade Node.js packages to latest stable versions.",
        "taskDate": "2025-09-14",
        "category": "Development",
        "active": false,
        "newTask": false,
        "completed": true,
        "failed": false
      },
      {
        "taskTitle": "Fix broken tests",
        "taskDescription": "Resolve failing unit tests after recent merge.",
        "taskDate": "2025-09-15",
        "category": "Testing",
        "active": true,
        "newTask": false,
        "completed": false,
        "failed": false
      }
    ]
  },
  {
    "id": 4,
    "firstName": "Krishna",
    "email": "employee4@example.com",
    "password": "123",
    "taskCount": {
      "active": 2,
      "newTask": 2,
      "completed": 2,
      "failed": 0
    },
    "tasks": [
      {
        "taskTitle": "Optimize queries",
        "taskDescription": "Improve database query performance for dashboard.",
        "taskDate": "2025-09-16",
        "category": "Development",
        "active": true,
        "newTask": true,
        "completed": false,
        "failed": false
      },
      {
        "taskTitle": "Security audit",
        "taskDescription": "Check codebase for vulnerabilities.",
        "taskDate": "2025-09-17",
        "category": "Testing",
        "active": false,
        "newTask": false,
        "completed": true,
        "failed": false
      },
      {
        "taskTitle": "Daily standup",
        "taskDescription": "Share updates in morning standup meeting.",
        "taskDate": "2025-09-06",
        "category": "Meeting",
        "active": false,
        "newTask": false,
        "completed": true,
        "failed": false
      },
      {
        "taskTitle": "Fix CSS bugs",
        "taskDescription": "Resolve styling issues on mobile layout.",
        "taskDate": "2025-09-18",
        "category": "Development",
        "active": true,
        "newTask": true,
        "completed": false,
        "failed": false
      }
    ]
  },
  {
    "id": 5,
    "firstName": "Riya",
    "email": "employee5@example.com",
    "password": "123",
    "taskCount": {
      "active": 2,
      "newTask": 2,
      "completed": 1,
      "failed": 1
    },
    "tasks": [
      {
        "taskTitle": "Research new tools",
        "taskDescription": "Explore monitoring tools for production environment.",
        "taskDate": "2025-09-19",
        "category": "Research",
        "active": true,
        "newTask": true,
        "completed": false,
        "failed": false
      },
      {
        "taskTitle": "Deploy hotfix",
        "taskDescription": "Push urgent bugfix to production server.",
        "taskDate": "2025-09-20",
        "category": "Development",
        "active": false,
        "newTask": false,
        "completed": true,
        "failed": false
      },
      {
        "taskTitle": "User feedback analysis",
        "taskDescription": "Review and categorize feedback from recent release.",
        "taskDate": "2025-09-21",
        "category": "Documentation",
        "active": false,
        "newTask": false,
        "completed": false,
        "failed": true
      },
      {
        "taskTitle": "Create onboarding guide",
        "taskDescription": "Prepare guide for new team members.",
        "taskDate": "2025-09-22",
        "category": "Documentation",
        "active": true,
        "newTask": true,
        "completed": false,
        "failed": false
      }
    ]
  }
];


const admin = [
  {
    "id": 1,
    "email": "admin@example.com",
    "password": "123"
  }
];

export const setLocalStorage = () => {
    localStorage.setItem('employees', JSON.stringify(employees));
    localStorage.setItem('admin', JSON.stringify(admin));
}

export const getLocalStorage = () => {
    const employees = JSON.parse(localStorage.getItem('employees'));
    const admin = JSON.parse(localStorage.getItem('admin'));

    return {employees, admin};
}
