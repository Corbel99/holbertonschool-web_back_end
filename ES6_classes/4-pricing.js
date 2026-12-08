import Currency from './3-currency.js';

export default class Pricing {
  // quand : new Pricing(100, new Currency('EUR', 'Euro'))
  // alors : on range les valeurs en passant par les setters
  constructor(amount, currency) {
    this.amount = amount;
    this.currency = currency;
  }

  // quand on lit p.amount → on renvoie le coffre _amount
  get amount() {
    return this._amount;
  }

  // quand on écrit p.amount = ... → on range dans _amount
  set amount(value) {
    this._amount = value;
  }

  // quand on lit p.currency → on renvoie l'objet Currency
  get currency() {
    return this._currency;
  }

  // quand on écrit p.currency = ... → on vérifie que c'est bien une Currency
  set currency(value) {
    if (!(value instanceof Currency)) {
      throw new TypeError('Currency must be a Currency');
    }
    this._currency = value;
  }

  // quand on appelle p.displayFullPrice() → '100 Euro (EUR)'
  displayFullPrice() {
    return `${this.amount} ${this.currency.name} (${this.currency.code})`;
  }

  // méthode statique : on l'appelle sur la CLASSE, pas sur un objet
  // quand on appelle Pricing.convertPrice(100, 1.1) → 110
  static convertPrice(amount, conversionRate) {
    return amount * conversionRate;
  }
}
