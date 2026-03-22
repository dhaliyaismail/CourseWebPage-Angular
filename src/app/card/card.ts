import { Component } from '@angular/core';
import { Title } from '@angular/platform-browser';

@Component({
  selector: 'app-card',
  imports: [],
  templateUrl: './card.html',
  styleUrl: './card.css',
})
export class Card {
  courses=[
    {
    id:1,
    title:"Angular",
    description:"Angular is a TypeScript-based free and open-source single-page web application framework",
    image:"angular.png"
  },

  {
    id:2,
    title:'BootStrap',
    description:'Bootstrap is the world’s most popular free, open-source front-end framework used to develop responsive, mobile-first websites.',
    image:"bs.png"
  },
  {
    id:3,
    title:'C',
    description:'The C programming language is a powerful, general-purpose, procedural language',
    image:"c.png"
  },
  {
    id:4,
    title:'CPP',
    description:'C++ is a high-performance, general-purpose programming language .',
    image:"cpp.png"
  },
  {
    id:5,
    title:"CSharp",
    description:"C# is a general-purpose high-level programming language",
    image:"cs.png"
  },
  {
    id:6,
    title:'DBMS',
    description:'A Database Management System (DBMS) is software that enables users to efficiently create, manage, retrieve, and manipulate data in a structured database.',
    image:"dbms.png"
  },
  {
    id:7,
    title:'Java',
    description:'Java is a widely-used, object-oriented, and platform-independent programming language designed to "write once, run anywhere" (WORA).',
    image:"java.png"
  },
  {
    id:8,
    title:"PHP",
    description:"PHP (Hypertext Preprocessor) is a widely-used, open-source server-side scripting language designed for web development to create dynamic, interactive websites",
    image:"php.png"
  },
  {
    id:9,
    title:'Python',
    description:'Python is a high-level, general-purpose programming language designed for readability and simplicity.',
    image:"python.jfif"
  }
]
}


