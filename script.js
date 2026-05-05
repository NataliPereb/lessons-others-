class Worker {
    constructor(name, surname, age, position) {
        this.name = name;
        this.surname = surname;
        this.age = age;
        this.position = position;
    }

    get age() {
        return this._age;
    }

    set age(value) {
        if (value < 18) {
            console.log("Слишком молод!");
        } else if (value > 65) {
            console.log("Пенсионный возраст!");
        } else {
            this._age = value;
        }
    }

    getInfo() {
        return {
            fullName: `${this.name} ${this.surname}`,
            age: this.age,
            position: this.position,
        };
    }

    birthday(ege) {
        this.age += 1;
        return this.age;
    }
}

class Driver extends Worker {
    constructor(
        name,
        surname,
        age,
        position,
        drivingCategory,
        experienceYears,
    ) {
        super(name, surname, age, position);
        this.drivingCategory = drivingCategory;
        this.experienceYears = experienceYears;
    }

    showLicense() {
        return this.drivingCategory;
    }

    addExperience(years) {
        this.experienceYears += 1;
        return this.experienceYears;
    }
}

class Programmer extends Worker {
    constructor(
        name,
        surname,
        age,
        position,
        programmingLanguage,
        experienceYears,
    ) {
        super(name, surname, age, position);
        this.programmingLanguage = programmingLanguage;
        this.experienceYears = experienceYears;
    }
}

class Designer extends Worker {
    constructor(name, surname, age, position, software, portfolioCount) {
        super(name, surname, age, position);
        this.software = software;
        this.portfolioCount = portfolioCount;
    }
}

class Manager extends Worker {
    constructor(name, surname, age, position, teamSize, department) {
        super(name, surname, age, position);
        this.teamSize = teamSize;
        this.department = department;
    }
}
