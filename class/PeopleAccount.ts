import { DioAccount } from "./DioAccount"

export class PeopleAccount extends DioAccount {
  doc_id: number

  constructor(doc_id: number, name: string, accountNumber: number){
    super(name, accountNumber)
    this.doc_id = doc_id
  }

  deposit(value: number): void {
    if (this.validateStatus()) {
      this.setBalance(this.getBalance() + value)
    }
  }
}