// 1///////////////////////////////
// //1-masala

// function qiymat_qaytaruvchi<T>(value: T): T {
//   return value;
// }

// qiymat_qaytaruvchi<number>(10);  
// qiymat_qaytaruvchi<string>("TypeScript");  

// //2-masala

// function firstElement<T>(arr: T[]): T | undefined {
//   return arr[0];
// }

// firstElement([1, 2, 3]);       
// firstElement(["audi", "bmw", "lamborghini"]);    

// //3-masala

// function lastElement<T>(arr: T[]): T | undefined {
//   return arr[arr.length - 1];
// }

// lastElement([1, 2, 3]);       
// lastElement(["audi", "bmw", "lamborghini"]); 

// //4-masala

// interface KeyValue<K, V> {
//   key: K;
//   value: V;
// }

// const item: KeyValue<string, string> = {
//   key: "BMW",
//   value: "m5 competetion"
// };

// console.log(item.key)  
// console.log(item.value)

// //5-masala

// function getLength<T extends { length: number }>(item: T): number {
//   return item.length;
// }

// console.log(getLength("Salom")) 
// console.log(getLength([1, 2, 3, 4]));


// //6-masala

// function minNumber(arr: number[]): number {
//   return Math.min(...arr);
// }

// console.log(minNumber([556, 2455, 9458, 154]) );
 

// 2//////////////////
// //1-masala

// function birlashtirish<T, U>(a: T, b: U): T & U {
//   return { ...a, ...b };
// }

// const birlashgan = birlashtirish(
//   { name: "Ali" },
//   { age: 20 }
// );

// console.log(birlashgan.name)
// console.log(birlashgan.age)

// //2-masala

// function sortArray<T extends number | string>(arr: T[]): T[] {
//   return [...arr].sort();
// }

// console.log(sortArray([3, 1, 2]))
// console.log(sortArray(["audi", "bmw", "lamborghini","zeekr"]))

// //3-masala

// interface Store<T> {
//   data: T[];
// }

// function create<T>(store: Store<T>, item: T): void {
//   store.data.push(item);
// }

// const store: Store<number> = {
//   data: []
// };

// create(store, 10);
// create(store, 20);

// console.log(store.data);
 
// //4-masala

// class ArrayManager<T> {
//   items: T[] = [];

//   add(item: T) {
//     this.items.push(item);
//   }

//   remove(index: number) {
//     this.items.splice(index, 1);
//   }

//   length(): number {
//     return this.items.length;
//   }
// }

// const manager = new ArrayManager<string>();

// manager.add("Audi");
// manager.add("Bugatti");
// manager.add("genesis");

// manager.remove(1);

// console.log(manager.items)
// console.log(manager.length())

// //5-masala

// function printValue<T extends number | string>(value: T): T {
//   return value;
// }
// console.log(printValue(100));  
// console.log(printValue("Hello"))

// //6-masala

// function uniqueArray<T>(arr: T[]): T[] {
//   return Array.from(new Set(arr));
// }
// console.log(uniqueArray([1, 1, 2, 3, 3]))
// console.log(uniqueArray(["a", "a", "b", "c"]))

// 3////////////////////////////

// //1-masala

// class KeyValueStore<K, V> {
//   private store = new Map<K, V>();

//   add(key: K, value: V): void {
//     this.store.set(key, value);
//   }

//   get(key: K): V | undefined {
//     return this.store.get(key);
//   }
// }
// const kv = new KeyValueStore<number, string>();

// console.log(kv.add(1, "Apple"))
// console.log(kv.add(2, "Banana"))
// console.log(kv.get(1))

// //2-masala

// class Stack<T> {
//   private items: T[] = [];

//   push(item: T): void {
//     this.items.push(item);
//   }

//   pop(): T | undefined {
//     return this.items.pop();
//   }

//   peek(): T | undefined {
//     return this.items[this.items.length - 1];
//   }

//   isEmpty(): boolean {
//     return this.items.length === 0;
//   }
// }
// const stack = new Stack<number>();

// stack.push(10);
// stack.push(20);

// stack.peek();   // 20
// stack.pop();    // 20
// stack.isEmpty(); // false

// //3-masala

// function groupBy<T, K extends string | number>(
//   arr: T[],
//   keyFn: (item: T) => K
// ): Record<K, T[]> {
//   return arr.reduce((acc, item) => {
//     const key = keyFn(item);
//     acc[key] = acc[key] || [];
//     acc[key].push(item);
//     return acc;
//   }, {} as Record<K, T[]>);
// }
// const users = [
//   { name: "Ali", role: "admin" },
//   { name: "Vali", role: "user" },
//   { name: "Hasan", role: "admin" }
// ];

// groupBy(users, u => u.role);

// //4-masala

// function mergePairs<K, V>(
//   a: [K, V],
//   b: [K, V]
// ): [K, V][] {
//   return [a, b];
// }
// mergePairs(
//   ["a", 1],
//   ["b", 2]
// );

// //5-masala

// class LimitedArray<T> {
//   private items: T[] = [];

//   constructor(private maxSize: number) {}

//   add(item: T): void {
//     if (this.items.length >= this.maxSize) {
//       throw new Error("Limitdan oshib ketdi");
//     }
//     this.items.push(item);
//   }

//   getAll(): T[] {
//     return this.items;
//   }
// }
// const a = new LimitedArray<number>(2);

// console.log(a.add(1));
// console.log(a.add(2));
// console.log(a.getAll());

// 4//////////////////////////

// //1-masala

// class Queue<T> {
//   private items: T[] = [];

//   enqueue(item: T): void {
//     this.items.push(item);
//   }

//   dequeue(): T | undefined {
//     return this.items.shift();
//   }

//   front(): T | undefined {
//     return this.items[0];
//   }

//   isEmpty(): boolean {
//     return this.items.length === 0;
//   }
// }
// const queue = new Queue<string>();

// console.log(queue.enqueue("A"))
// console.log(queue.enqueue("B"))

// console.log(queue.front())
// console.log(queue.dequeue())


// //2-masla

// interface Tree<T> {
//   value: T;
//   children?: Tree<T>[];
// }
// const tree: Tree<number> = {
//   value: 1,
//   children: [
//     { value: 2 },
//     { value: 3, children: [{ value: 4 }] }
//   ]
// };


// //3-masala

// function filterByType<T>(
//   arr: unknown[],
//   type: "string" | "number"
// ): T[] {
//   return arr.filter(item => typeof item === type) as T[];
// }
// filterByType<number>([1, "a", 2, "b"], "number");


// //4-masala

// function uniqueGeneric<T>(arr: T[]): T[] {
//   return [...new Set(arr)];
// }
// console.log(uniqueGeneric([1,1,2,3]))

// //5-masala

// class Storage<T, U> {
//   private data = new Map<T, U>();

//   set(key: T, value: U): void {
//     this.data.set(key, value);
//   }

//   get(key: T): U | undefined {
//     return this.data.get(key);
//   }
// }
// const storage = new Storage<string, number>();

// console.log(storage.set("age", 20))
// console.log(storage.get("age"));


