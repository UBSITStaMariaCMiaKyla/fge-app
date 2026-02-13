import { Component } from '@angular/core';

interface PaymentInfo {
  firstName: string;
  lastName: string;
  email: string;
  cardNumber: string;
  expiryDate: string;
  cvv: string;
  amount: number;
  paymentMethod: string;
  agree: boolean;
}

@Component({
  selector: 'app-paymentinfo',
  templateUrl: './paymentinfo.html',
  styleUrl: './paymentinfo.css',
})
export class Paymentinfo {

  payment: PaymentInfo = {
    firstName: '',
    lastName: '',
    email: '',
    cardNumber: '',
    expiryDate: '',
    cvv: '',
    amount: 0,
    paymentMethod: 'Credit Card',
    agree: false
  };

  paymentMethods: string[] = [
    'Credit Card',
    'Debit Card',
    'GCash',
    'PayPal'
  ];

  submitFakePayment() {
    alert('Payment submitted (demo only).');
  }

}
