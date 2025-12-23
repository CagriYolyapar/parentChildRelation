/*Product modelimiz...Niyetimiz Parent component'in (ana component'imizin) child component'i cagırırken ona bu tip array'inde bir veri göndermesidir */

export class Product {
  id: number;
  name: string;
  price: number;

  constructor(id: number, name: string, price: number) {
    this.id = id;
    this.name = name;
    this.price = price;
  }
}
