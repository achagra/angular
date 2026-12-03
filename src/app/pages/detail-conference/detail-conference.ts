import { Component } from '@angular/core';
import { ConferenceService } from '../../services/conference-service';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-detail-conference',
  imports: [],
  templateUrl: './detail-conference.html',
  styleUrl: './detail-conference.css',
})
export class DetailConference {
  constructor(private confService: ConferenceService, private currentRoute: ActivatedRoute) {
}

ngOnInit() {
  console.log(this.confService.List);
  console.log(this.currentRoute.snapshot.params['id']);
  //how tp search the conference
  let id = this.currentRoute.snapshot.params['id'];
  let conference = this.confService.List.find((conf) => conf.id == id);
  console.log(conference);
} 
}
