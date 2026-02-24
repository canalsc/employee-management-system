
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