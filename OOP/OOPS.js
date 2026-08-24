//OOPS in js

//! Encapsulation
class BankAccount {
    // Private Variable
    #balance
    constructor(owner, Inibalance) {
        this.owner = owner;
        this.Inibalance = Inibalance;
    }
    // Method: Abstraction:- Balance add ho raha ha lakin bahir deposit he show ho raha ha.
    deposit(amount) {
        this.#balance += amount
        return `Naya balance: ${this.#balance}`;
    };
    getBalance() {
        return `${this.owner} ka balance ${this.Inibalance} `;
    }
};

// Inheritance (extent the class of fist class)
class SavingAccount extends BankAccount {
    constructor(owner, Inibalance, interstRate) {
        super(owner, Inibalance)
        this.interstRate = interstRate;
    }
    // Extra fucn

    addInterst() {
        const interst = 500;
        this.deposit(interst)
    };
}

const acc = new SavingAccount("Rahid", 10000, 5);
acc.deposit(500);
console.log(`${this.getBalance}`);
// myAcc.#balance; // ❌ Error: Private field cannot be accessed outside

//! 2. Without Class(Functional / Prototype - based OOP)
function CreateBankAccount(owner, InitialBalance) {
    let balance = InitialBalance;

    return {
        owner: owner,
        deposit(amount) {
            this.balance += amount;
            return `Naya balance: ${balance}`;
        },
        getBalance() {
            return `${owner} ka balance`;
        }
    };
};

const account = CreateBankAccount("Rahid", 10000);
account.deposit(3000)
console.log(account.getBalance);
// console.log(account.balance);  // Error Var is private

//! B.Inheritance(Prototypes / Object.create)

const animal = {
    eat() {
        console.log(`${this.name} kahana kha raha hai`);
    }
};

// Child Factory Function
function createDog(name, breed) {
    const dog = Object.create(animal);
    dog.name = name;
    dog.breed = breed

    dog.bark = function () {
        console.log(`${this.name} bhonk raha hai`);
    }
    return dog;
}

const myDog = createDog("Tommy", "German Shepherd")
myDog.bark(); // Tommy bhonk raha hai!
myDog.eat();  // Tommy khana kha raha hai. (Inherited from Animal)

//! 1. Class - based Polymorphism(Method Overriding)
class PaymentMethod {
    pay(amount) {
        console.log(`Rs. ${amount} ki payment process ho rahi hai...`);
    };
};

class StripePayment extends PaymentMethod {
    pay(amount) {
        console.log(`Credit Card se Rs. ${amount} deduct hue.`);
    };
};

class JazzCashPayment extends PaymentMethod {
    // Method Overriding
    pay(amount) {
        console.log(`JazzCash Wallet se Rs. ${amount} send hue.`);
    };
};
// --- POLYMORPHISM IN ACTION ---
function checkout(paymentGateway, amount) {
    // Is function ko parwah nahi ke gateway konsa hai, bas 'pay' call kar dega
    paymentGateway.pay(amount);
}

checkout(new StripePayment(), 5000);   // Output: Credit Card se Rs. 5000 deduct hue.
checkout(new JazzCashPayment(), 5000); // Output: JazzCash Wallet se Rs. 5000 send hue

//! 2. Without Class(Functional Polymorphism / Duck Typing) 

// Object 1: Circle Factory
const createCircle = (radius) => ({
    calculateArea: () => Math.PI * radius * radius
});

// Object 2: Square Factory
const createSquare = (side) => ({
    calculateArea: () => side * side
});

// Polymorphic Function
function renderArea(shape) {
    // shape chahe Circle ho ya Square, bas 'calculateArea()' hona chahiye
    console.log(`Calculated Area: ${shape.calculateArea()}`);
}

const circle = createCircle(5);
const square = createSquare(4);

renderArea(circle); // Calculated Area: 78.53...
renderArea(square); // Calculated Area: 16

//! 1. Class - based Abstraction Example

class OrderProcessor {
    // Complex Inner Steps (Hidden / Private)
    #checkStock(productId) {
        console.log("Database mein stock check ho raha hai...");
        return true;
    }

    #chargeCustomer(amount) {
        console.log("Stripe gateway se payment deduct ho rahi hai...");
        return true;
    }

    #sendInvoiceEmail(user) {
        console.log("PDF invoice generate ho kar email bhej di gayi hai.");
    }

    // PUBLIC METHOD (Abstraction: Bahar ki duniya ko sirf is 1 method se matlab hai)
    placeOrder(user, productId, amount) {
        if (this.#checkStock(productId) && this.#chargeCustomer(amount)) {
            this.#sendInvoiceEmail(user);
            return "Order Successfully Placed!";
        }
    }
};

// --- Usage ---
const shop = new OrderProcessor();
shop.placeOrder({ name: 'Rahid' }, "12345", 20000);


//^ Encapsulation:- Private the variables
//^ Inheritance:- Getting Obj and method of another Class and function is called Inherit.
//^ Abstraction:- Hide some Function which is not neccessary to show to public. show only simple function which is public and not for harm.
//^ Polymorphism:- child overRide the parent Functions and methods.