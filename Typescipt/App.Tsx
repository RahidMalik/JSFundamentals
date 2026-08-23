//! 1. 🗺️ Visual Map: TypeScript Core Concepts
// 1. TypeScript kya hai aur JS ke muqable mein kyun use karein?
// TypeScript asal mein JavaScript ka baap (Superset) hai. Jo code JavaScript mein chalta hai, woh TypeScript mein bhi chalta hai, lekin TS iske oopar ek "Type System" ki layer laga deta hai.

// JavaScript ek dynamically typed language hai, yani aap ek variable mein pehle number aur baad mein string save kar sakte hain, aur JS chup chaap maan legi—jab tak browser mein error na phat jaye. TypeScript statically typed hai, jo code likhte waqt hi editor mein laal line (error) de deta hai.
"TypeScript is a statically typed superset of JavaScript. Hum isay JS par prefer isliye karte hain kyunki yeh Compile-Time Error Checking provide karta hai. Is se production mein aane wale runtime errors (jaise undefined is not a function) pehle hi code editor mein catch ho jate hain, auto-completion behtar milti hai, aur large teams mein code maintain karna asan ho jata hai.";

//! 2. any, unknown, never aur void mein farq?
// Yeh chaaron TypeScript ke sab se zyada pooche jane wale "Special Types" hain.

//& any: "Jo marzi aaye aane do." Type checking completely band kar deta hai. Isay use karne ka matlab hai aap wapas raw JavaScript likh rahe hain.

//& unknown: "Kuch bhi aaskta hai, lekin pehle check karo." Yeh any ka safe version hai. Is type ke data par tab tak koi action nahi perform kar sakte jab tak TS ko bata na do ke asal mein yeh konsi type hai.

//& void: "Main kuch nahi laa raha." Jab koi function apna kaam karta hai lekin kuch return nahi karta (just like console.log ya state update).

//& never: "Main kabhi mukammal nahi hounga." Yeh tab lagta hai jab koi function ya toh infinite loop mein phans jaye, ya hamesha Error throw kar de. Aisi function kabhi normal return tak pohanchti hi nahi.

// ❌ any (Dangerous)
let myAny: any = 5;
myAny.toUpperCase(); // Code editor chup rahega, par browser mein phat jayega.

// ✅ unknown (Safe)
let myUnknown: unknown = "Hello";
// myUnknown.toUpperCase(); // ❌ TS error dega: "Object is of type 'unknown'"
if (typeof myUnknown === "string") {
  myUnknown.toUpperCase(); // ✅ Ab allowed hai.
}

// 🟢 void (Returns nothing)
function logMessage(): void {
  console.log("Just printing, returning nothing.");
}

// 🔴 never (Never finishes)
function throwError(msg: string): never {
  throw new Error(msg); // Function yahan break ho jayegi
}

//! 3. Type Aliases aur Interfaces kya hain?
// Dono ka maqsad Object ki shakal (shape) define karna hai, lekin dono ke use cases mein thora farq hai.

// Interface: Sirf aur sirf Objects aur Classes ki shakal ban banane ke liye use hota hai. Iski sab se badi khasiyat Declaration Merging hai (yani agar aap do same naam ke interface banayein, toh wo aapas mein automatically combine ho jate hain).

// Type Alias: Yeh sirf ek "Nickname" hai. Is se aap Objects bhi define kar sakte hain, lekin iski asli power primitive types (string, number) aur Union/Intersection (string | number) banane mein hai.

// 1. Interface (Objects ke liye best hai)
interface User {
  name: string;
  age: number;
}
// Hum interface ko "extend" kar sakte hain:
interface Admin extends User {
  role: string;
}

// 2. Type (Unions aur custom aliases ke liye best hai)
type ID = string | number; // 💡 Interface yeh nahi kar sakta!
type Status = "pending" | "success" | "failed";

("Dono object shapes define karne ke liye use hote hain. Lekin Interfaces extensible hote hain (via extends keyword aur declaration merging), isliye Object-Oriented patterns aur APIs ka schema banate waqt inhe prefer kiya jata hai. Types zyada flexible hote hain kyunki wo Union (|) aur Intersection (&) types ko support karte hain. Meri approach yeh hoti hai ke objects ke liye Interface aur union/primitive types ke liye Type Alias use karun.");

//! 4. Generics kya hain?
// Generics ko aap ek "Khali Dabba" (Template) samajh lein jiska type us waqt decide hota hai jab hum us dabba ko use karte hain.

// Agar aap ek function banate hain jo jo bhi usay dia jaye, wahi wapas kar de, toh aap usay any type nahi dena chahenge, kyunki us se type checking khatam ho jayegi. Generics T (placeholder) use karke uski type ko dynamic banate hain.

// TypeScript

// Bina Generics: Type loss ho rahi hai, any wapis aaraha hai
function echoAny(arg: any): any {
  return arg;
}

// Generics Ke Sath: Jo type jaye gi, TS wohi type lock kar dega
function echo<T>(arg: T): T {
  return arg;
}

// Result:
const str = echo<string>("Hello"); // TS janta hai 'str' string hai
const number = echo<number>(100); // TS janta hai 'num' number hai

//! 5. Utility Types kya hain?
// 👔 Humara Original 3-Piece Suit (Base Interface)
interface User {
  id: string;
  name: string;
  email: string;
}
// ✂️ Darzi: 'User' type lo, aur usme se 'id' ko nikal do (Omit kardo)
type CreateUserInput = Omit<User, "id">;

// Ab hume naya interface likhne ki zaroorat nahi pari!
// const newUserInfo: CreateUserInput = {
//   name: "Rahid",
//   email: "rahid@example.com"
//   // id: "123" // ❌ TS Error: 'id' yahan nahi aa sakta
// };

// ✂️ Darzi: 'User' type lo, aur usme se sirf 'name' aur 'email' utha lo
type UserContactCard = Pick<User, "name" | "email">;

const displayCard: UserContactCard = {
  name: "Rahid",
  email: "rahid@example.com",
};

// ✂️ Darzi: 'User' type lo, aur sab ke aage '?' (optional marker) laga do
type UpdateUserBody = Partial<User>;

// Iska matlab TS ne khud hi yeh bana dia peeche:
// { id?: string, name?: string, email?: string }

// Ab sab allowed hai:
const update1: UpdateUserBody = { name: "Rahid 2.0" }; // ✅ Sirf naam badlo
const update2: UpdateUserBody = { email: "new@email.com" }; // ✅ Sirf email badlo
const update3: UpdateUserBody = {}; // ✅ Kuch bhi mat bhejo, sab allowed hai!

// Rule: Key hamesha 'string' hogi, Value hamesha 'number' hogi
type UserScores = Record<string, number>;

const tournamentScores: UserScores = {
  Ali: 95,
  Zara: 88,
  // "Omar": "Eighty" // ❌ TS Error: Type 'string' is not assignable to type 'number'
};

type Role = "admin" | "editor" | "viewer";
interface RolePermissions {
  canDelete: boolean;
  canEdit: boolean;
}

// Ek object jismein sirf (admin/editor/viewer) keys ho sakti hain
// aur unki value RolePermissions ka object hogi.
const permissionsMap: Record<Role, RolePermissions> = {
  admin: { canDelete: true, canEdit: true },
  editor: { canDelete: false, canEdit: true },
  viewer: { canDelete: false, canEdit: false },
};

interface DatabaseConfig {
  host: string;
  port: number;
}

// 🔒 Darzi: Is object ko lock kardo (Readonly)
type LockedConfig = Readonly<DatabaseConfig>;

const dbSettings: LockedConfig = {
  host: "localhost",
  port: 5432,
};

// dbSettings.port = 3000; // ❌ TS Error: Cannot assign to 'port' because it is a read-only property.

// Ek function jo object return kar raha hai
function getUserSession() {
  return {
    userId: "123",
    isLoggedIn: true,
    token: "abc_xyz",
  };
}

// 🕵️ Darzi: Pata lagao ke yeh function aakhir mein kya wapis deta hai
// 'typeof getUserSession' se pehle function ki type aayegi, phir ReturnType uski aakhri value nikalega.
type SessionData = ReturnType<typeof getUserSession>;

/*
TS ne SessionData ko khud bakhud yeh bana diya:
{
  userId: string;
  isLoggedIn: boolean;
  token: string;
}
*/

interface UserProfile {
  id: number;
  name?: string; // Pehle optional tha
  age?: number; // Pehle optional tha
}

// 👨‍🏫 Teacher: Ab sab kuch dena lazmi hai! ? ka nishaan hata do.
type CompleteProfile = Required<UserProfile>;

const user1: CompleteProfile = {
  id: 1,
  name: "Rahid",
  age: 25, // Agar name ya age nahi doge, toh TS error dega!
};
type AvailableColors = "red" | "green" | "blue" | "yellow";

// 🚫 Bouncer: "red" aur "yellow" ko nikal bahar karo!
type CoolColors = Exclude<AvailableColors, "red" | "yellow">;

// Ab CoolColors sirf "green" | "blue" bacha hai.
let myShirt: CoolColors = "blue"; // ✅
// myShirt = "red"; // ❌ TS Error: Type '"red"' is not assignable to type 'CoolColors'.

type MixedData = string | number | boolean | string[];

// 🎫 VIP Pass: Is mix data mein se sirf wo nikalo jo 'string' ho ya 'boolean' ho.
type SafeData = Extract<MixedData, string | boolean>;

// Ab SafeData sirf 'string | boolean' bacha hai. (number aur string[] bahar ho gaye)
let info: SafeData = "Hello"; // ✅
info = true; // ✅
// info = 42; // ❌ TS Error

// 1. Database se aane wala Data
interface UserDBRow {
  id: string;
  email: string;
  passwordHash: string; // ⚠️ Frontend ko nahi dena!
  role?: string; // Optional
}

// 2. Frontend ko bhejne wala Data
// Hum Omit se password nikalenge, aur Required se ensure karenge ke role empty na ho.
type SafeUserForFrontend = Required<Omit<UserDBRow, "passwordHash">>;

// Resulting Type (Frontend ke liye):
// {
//   id: string;
//   email: string;
//   role: string; (Ab yeh lazmi hai, optional nahi raha)
// }

("Aap MERN stack mein sab se zyada inhi 7 Utility types (Partial, Pick, Omit, Record, Readonly, ReturnType, NonNullable) se takrayenge. Inko samajh liya toh TypeScript ke 80% complex objects aasan ho jayenge!");

//! 6. Type Inference kya hai?
// Desi Analogy (Samajhdar Padosi):
// Aapko har waqt padosi ko batane ki zaroorat nahi padti ke aap kya karne lage hain; aapke hath mein bat dekh kar woh khud samajh jata hai ke aap cricket khelne ja rahe hain. TypeScript bhi initial value dekh kar automatically variable ki type "guess" (infer) kar leta hai.

// Humne yahan ': string' nahi likha, lekin TS ko pata hai yeh string hai
let city = "Rawalpindi";

// city = 100; // ❌ TS Error dega: Type 'number' is not assignable to type 'string'.

// Function return type bhi TS khud infer kar leta hai
function add(a: number, b: number) {
  return a + b; // TS infers return type is 'number'
}

// Interview Answer:

("Type Inference TypeScript ka wo mechanism hai jismein compiler variable ki initial value, default parameters, ya function ki return value dekh kar type automatically deduce (infer) kar leta hai. Is se humein har jagah explicitly types define nahi karni padti aur code clean rehta hai.");

//! 7. Enums explain karein
// 7. Enums explain karein
// Desi Analogy (Restaurant Menu):
// Aap waiter ko order dete waqt "Item number 3" kehte hain aur wo samajh jata hai ke "Biryani" laani hai. Enums (Enumerations) magic numbers ya strings ko aik meaningful naam de dete hain, taake code parhna asan ho jaye.

enum OrderStatus {
  Pending = "PENDING",
  Shipped = "SHIPPED",
  Delivered = "DELIVERED",
}

// Usage
let currentStatus: OrderStatus = OrderStatus.Delivered;

if (currentStatus === OrderStatus.Delivered) {
  console.log("Package aagaya!");
}

// Interview Answer:

("Enums named constants ka ek set define karne ka tareeqa hain. Jab humare paas fixed set of related values hon (jaise user roles, directions, ya API status), toh hum Enums use karte hain taake hardcoded strings/numbers ki bajaye readable aur maintainable code likh sakein.");

//! 8. readonly aur const mein farq?
// 1. const (Variable ko lock karta hai)
const dbPassword = "password123";
// dbPassword = "newPassword"; // ❌ Error

interface DbConfig {
  readonly host: string;
  port: number;
}
const config: DbConfig = { host: "Localhost", port: 5000 };
// config.host = "localhost" // Error cuz it is read-only propeerty
config.port = 3000; // allow

//! 9. Interface aur Abstract Class mein farq?
interface IPayment {
  processPayment(amount: number): void;
  saveToDatabase(id: string): void; // Sirf rule bataya hai
}

class StripePayment implements IPayment {
  processPayment(amount: number) {
    console.log(`Stripe se ${amount} charge ho gaye.`); // Stripe specific logic
  }
  saveToDatabase(id: string) {
    console.log(`Database mein ${id} save ho gaya.`); // ⚠️ Duplicate Code
  }
}

class PayPalPayment implements IPayment {
  processPayment(amount: number) {
    console.log(`PayPal se ${amount} charge ho gaye.`); // PayPal specific logic
  }
  saveToDatabase(id: string) {
    console.log(`Database mein ${id} save ho gaya.`); // ⚠️ Duplicate Code
  }
}
// 🏗️ Adha bana hua ghar (Abstract Class)
abstract class BasePayment {
  // 1. Fully Implemented Method (Dhancha / Real Code)
  // Yeh Stripe aur PayPal dono ko muft (free) mein mil jayega
  saveToDatabase(id: string) {
    console.log(`Database mein ${id} save ho gaya. Common Code!`);
  }

  // 2. Abstract Method (Naksha / Rule)
  // Iske aage body {} nahi hai. Yeh child class ko lazmi khud likhna hoga
  abstract processPayment(amount: number): void;
}

// 🏠 Mukammal Ghar 1 (Child Class)
class Stripe extends BasePayment {
  // Humein sirf Stripe ki logic likhni pari, saveToDatabase automatically mil gaya!
  processPayment(amount: number) {
    console.log(`💳 Stripe logic: Charging $${amount}`);
  }
}

// 🏠 Mukammal Ghar 2 (Child Class)
class PayPal extends BasePayment {
  processPayment(amount: number) {
    console.log(`🅿️ PayPal logic: Redirecting for $${amount}`);
  }
}

// 🚀 Use karke dekhte hain
const myPayment = new Stripe();
myPayment.processPayment(500); // Child ka apna method chala
myPayment.saveToDatabase("TXN_123"); // Parent (Abstract class) ka method chala

// const test = new BasePayment(); // ❌ ERROR: Cannot create an instance of an abstract class.
abstract class MasterChai {
  paniUbalo() {
    console.log("pani ubal raha ha");
  }

  cupMeinDalo() {
    console.log("☕ Garam garam chai cup mein daal di!");
  }

  abstract ingredientsDalo(): void;
}

class kadak extends MasterChai {
  ingredientsDalo() {
    console.log("pati dalo or baki misaly bhi dalo");
  }
}
class GreenTea extends MasterChai {
  // Isay bhi pani ubalne wala code muft mein mil gaya.

  // Isne sirf apne hisaab se ingredients dalne ka tareeqa likha:
  ingredientsDalo() {
    console.log(
      "🍃 Lipton ka Green Tea bag aur thora sa lemoo (lemon) daal diya.",
    );
  }
}

console.log("--- 1. KARAK CHAI KA ORDER ---");
const order1 = new kadak();
order1.paniUbalo(); // 👈 Master Class ka free code chala
order1.ingredientsDalo(); // 👈 Karak Chai ka apna code chala
order1.cupMeinDalo(); // 👈 Master Class ka free code chala

console.log("\n--- 2. GREEN TEA KA ORDER ---");
const order2 = new GreenTea();
order2.paniUbalo(); // 👈 Master Class ka free code chala
order2.ingredientsDalo(); // 👈 Green Tea ka apna code chala
order2.cupMeinDalo(); // 👈 Master Class ka free code chala

// const directOrder = new MasterChaiRecipe(); // ❌ ERROR!
// Aap direct Master recipe nahi pee sakte, wo sirf kaghaz par likha asool hai!

//! 10. Tuples kya hain?
// Desi Analogy (VIP Fixed Seats):
// Normal Array ek aam bus jaisi hai, jismein koi bhi kahin bhi beth jaye (agar type string[] hai toh sirf strings aayenge par length aur order koi fix nahi). Tuple ek Cinema ki Premium Row hai: Row mein sirf 2 seats hain, Seat 1 par lazmi number aayega, aur Seat 2 par lazmi string.

// Code Example:

// TypeScript
// Tuple: Length bhi fix hai, aur index ke hisaab se type bhi fix hai
let coordinates: [number, number] = [33.5651, 73.0169];

// React ka useState hook basically ek Tuple hi return karta hai!
// Jaise: const [count, setCount] = useState(0);
// Iski type conceptually yeh hoti hai: [number, function]
// Interview Answer:

("Tuple TypeScript mein ek special type ki array hai jismein array ki exact length aur har specific index ki data type pehle se defined aur fixed hoti hai. React hooks, khaas tor par useState, Tuples ka ek bohot aam use case hain kyunki wo fixed length (2 items) array return karte hain.");

//! 11. Mapped Types kya hain?
type Features = { darkMode: boolean; notifications: boolean };

// Mapped Type: Features ki har key ko lo, aur uski value ko string bana do
type FeaturesAsString = {
  [Key in keyof Features]: string;
};

// Result: { darkMode: string; notifications: string }

//! 12. Type Assertion kya hai? (as keyword)

// Desi Analogy (Police aur CNIC):
// Police walay ne aapko roka aur pucha "Tum kaun ho?". Unko aap par shaq ho raha hai, lekin aap poore confidence se apna ID card dikha kar kehte hain, "Main guarantee deta hoon main student hoon."
// TypeScript kabhi kabhi confuse ho jati hai ke data kya hai (khaas tor par API se aate waqt). Type Assertion (as) se developer TypeScript ko kehta hai: "Chup karo, mujhe tum se zyada pata hai ke yeh data kya hai."

// Code Example:

// TypeScript
// TS ko lagta hai document.getElementById hamesha 'HTMLElement' ya 'null' deta hai
// Lekin humein pakka pata hai ke yeh ek <input> tag hai
let myInput = document.getElementById("username") as HTMLInputElement;

// Ab hum bina error ke iski 'value' property use kar sakte hain
myInput.value = "Rahid";

//! 13. Interface Merging vs Type mein farq?

// ✅ INTERFACE MERGING (Automatic)
interface User {
  name: string;
}
interface User {
  age: number;
}
// TS dono ko mila dega. Ab User banate waqt name aur age dono lazmi hain.
// const u1: User = { name: "Rahid", age: 25 };

// ❌ TYPE (Merging Not Allowed)
type Animal = { type: string };
// type Animal = { weight: number; } // Error: Duplicate identifier 'Animal'

//! 14. strictNullCheck kaise kaam karta hai?
// Desi Analogy (Strict Checking on Airport):
// Normally code mein variables bolte hain "Main string hoon, par agar tum mujhe null (kuch nahi) bhi de do, main chala lunga."
// Agar aap tsconfig.json mein "strictNullChecks": true kar dein, toh yeh airport ki strict checking ban jati hai. Agar variable bola "Main string hoon", toh us mein ghalti se bhi null ya undefined nahi aa sakta.

// Code Example:

// TypeScript
// strictNullChecks: false (Sust checking)
let myName: string = "Rahid";
// myName = null; // ✅ TS chup rahega. Runtime pe app crash ho sakti hai.

// strictNullChecks: true (Strict checking - Best Practice!)
let yourName: string = "Ali";
// yourName = null; // ❌ TS Error: Type 'null' is not assignable to type 'string'.

//! 15. Ambient Declarations kya hain? (declare keyword)
// Desi Analogy (Dusri duniya ka visa):
// Farz karein aap ek JS library (jaise jQuery ya koi purani non-TypeScript library) use kar rahe hain. TypeScript chillaati hai "Yeh $ symbol kahan se aaya? Main isay nahi janti!"
// Ambient Declaration (declare) se aap TS ko tasalli dete hain, "Bhai ghabrao mat, yeh library bahar (dusri duniya/HTML) se aayegi, tum bas abhi error na do."

// Code Example:

// TypeScript
// global.d.ts file mein
// Hum TS ko bata rahe hain ke 'stripe' naam ka ek variable run-time par maujood hoga
// declare var Stripe1: any;

// Ab aap apni TS file mein aram se use kar sakte hain bina error ke
// Stripe.checkout();
//! 16. keyof aur typeof mein farq?

// Featuretypeof (Data ka ID Card)keyof (Object ki Chabiyaan)
// Kaam	JavaScript variable ki type batata hai.	TypeScript Object/Interface ki saari keys nikal kar Union banata hai.
// Input kya leta hai?	Ek variable ya value (Values par kaam karta hai).	Ek Type ya Interface (Types par kaam karta hai).
// 1. typeof
const myCity = "Rawalpindi";
type CityType = typeof myCity; // Result: "string"

// 2. keyof
interface Person {
  name: string;
  age: number;
}
type PersonKeys = keyof Person; // Result: "name" | "age"
//! 17. Index Signature kya hai?/
interface ErrorMessages {
  // Yeh Index Signature hai: Key ka naam kuch bhi string ho, value string hi hogi
  [key: string]: string;
}

const errors: ErrorMessages = {
  emailErr: "Email galat hai",
  passErr: "Password chota hai",
  // status: 404 // ❌ TS Error: Value string honi chahiye
};
//! 18. namespace aur module mein farq?

// Note: Modern React/Node.js mein namespace ab bohot kam use hota hai, sab module (ES6 import/export) hi use karte hain.

// import { User } from "./user";
// namespace Utils {
//   export const name = "Ali";
// }
