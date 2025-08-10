import { CompanyAccount } from './class/CompanyAccount'
import { People2Account } from './class/People2Account'
import { PeopleAccount } from './class/PeopleAccount'

const peopleAccount: PeopleAccount = new PeopleAccount(1, 'Hadassa', 10)
peopleAccount.deposit(10)
console.log(peopleAccount.getBalance())

const companyAccount: CompanyAccount = new CompanyAccount('DIO', 20)
companyAccount.deposit(10)
console.log(companyAccount.getBalance())

const people2Account: People2Account = new People2Account(2, 'Kaynã', 30)
people2Account.deposit(10)
console.log(people2Account.getBalance())