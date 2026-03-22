import { ChangeDetectorRef, Component } from '@angular/core';
import { Apiservices } from '../apiservices';

@Component({
  selector: 'app-products',
  imports: [],
  templateUrl: './products.html',
  styleUrl: './products.css',
})
export class Products {
  products:any[]=[]; //any type of data can come
  constructor(private apiservices:Apiservices,private cdr:ChangeDetectorRef){}
  
  ngOnInit(){
    this.apiservices.getProduts().subscribe((data:any)=>{
      this.products=data;
      this.cdr.detectChanges();
    });
  }
}
