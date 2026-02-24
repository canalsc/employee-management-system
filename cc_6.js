
//Base Class with describe() method
class Employee { 
    constructor(name, department) { 
        this.name = name; 
        this.department = department;
    } 
    describe() { 
        return `${this.name} works in ${this.department}`;
    }
}; 

//Subclass named manager that extends exployee with super() method 
class Manager extends Employee { 
    constructor(name, department, teamSize) { 
        super(name, department); 
        this.teamSize = teamSize;
    } 
    describe() { 
        return `${this.name} manages a team of ${this.teamSize} in ${this.department}`;
    }
} 

//Sample employees and managers 
const employees = [ 
    new Employee("Mirage", "Marketing"), 
    new Employee("Octane", "Sales"), 
    new Employee("New Castle", "Accounting"),
];

const managers = [ 
    new Manager("Fuse", "Marketing", 6), 
    new Manager("LifeLine", "Sales", 7),
    new Manager("Caustic", "Accounting", 7),
]
