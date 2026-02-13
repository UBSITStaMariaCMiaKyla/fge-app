import { Component } from '@angular/core';

type UserProfile = {
  name: string;
  email: string;
  age: number;
  location: string;
  bio: string;
};

@Component({
  selector: 'app-userprofile',
  templateUrl: './userprofile.html',
  styleUrl: './userprofile.css',
})
export class Userprofile {
  user: UserProfile = {
    name: 'Mia Kyla C. Sta. Maria',
    email: '20232386@s.ubaguio.edu',
    age: 19,
    location: 'Baguio City',
    bio: 'I am currently taking up a Bachelor of Science in Information Technology at the University of Baguio. While my academic focus is in technology and systems development, art has always been an important personal passion of mine. I mainly create traditional paintings, live sketches, and portraitures, and I actively participate in art exhibits whenever I have the opportunity. For me, art is a meaningful hobby that allows me to express creativity beyond the technical field, while continuously growing both academically and personally.'
  };
}
