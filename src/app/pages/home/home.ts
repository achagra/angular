import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Conference } from '../../models/conference';
import { ConferenceService } from '../../services/conference-service';
@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  //attribute
  title: string;
  listConferences: Conference[];
  searchTitle: string;

  //1- 1 method() to be executed in order
  //to create an instance Home
  constructor(private confService: ConferenceService) {
  }
  //2- Second method() to be executed
  ngOnInit() {
    this.title = 'Home 4DAS 9';
    this.listConferences = this.confService.List;
  }


  participate(conference: Conference): void {
    
    conference.nbr_Participation++;
  }

}
