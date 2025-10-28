import { ChangeDetectionStrategy, Component, inject, NgZone, OnInit } from '@angular/core';

@Component({
  selector: 'app-info-message',
  standalone: true,
  imports: [],
  templateUrl: './info-message.component.html',
  styleUrl: './info-message.component.css',
   
})
export class InfoMessageComponent implements OnInit{

  private zone = inject(NgZone)

  get debugOutput() {
    console.log('[InfoMessages] "debugOutput" binding re-evaluated.');
   /// return Math.random()
    return 'InfoMessage Component Debug Output';
  }

  onLog() {
    console.log('Clicked!');
  }

  ngOnInit()
  {
    setTimeout(()=>{
      console.log("inside timer 1")
    },4000)

    this.zone.runOutsideAngular(()=>{
      setTimeout(()=>{
      console.log("inside timer 2")
    },5000)
    })
   

  }
}
