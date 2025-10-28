import { ChangeDetectionStrategy, ChangeDetectorRef, Component, DestroyRef, inject, input, OnDestroy, OnInit, signal } from '@angular/core';
import { MessagesService } from '../messages.service';
import { AsyncPipe } from '@angular/common';

@Component({
  selector: 'app-messages-list',
  standalone: true,
  imports :[AsyncPipe],
  templateUrl: './messages-list.component.html',
  styleUrl: './messages-list.component.css',
  changeDetection:ChangeDetectionStrategy.OnPush,
 
})
export class MessagesListComponent{
  private messageService = inject(MessagesService)
  newMessages$ = this.messageService.messages$
  
  //RXJS CODE
  //private cdRef = inject(ChangeDetectorRef)
  //private destroyRef = inject(DestroyRef)
  //messages:string[] = []
  
  // get messages()
  // {
  //   return this.messageService.allMessages //we put this in getter since we need to get the latest message everytime we put a new mesage. if we put like messages = this.messageService.allMessages; then this will only run once and we will not get latest message which is added later

  // }

  //RXJS CODE
  // ngOnInit(): void {
  //   const sub = this.messageService.messages$.subscribe((msg)=>{ //this creates a permenant subsciption.So even though this code run only once the check happens everytime change happens in service data. in order to listen to the event emitted we use subscribe
  //     this.messages = msg //This line and line belows runs every single time a new message is added.
  //     this.cdRef.markForCheck() //THIS COMPONENT SHOULD NOW BE CHECKED FOR CHANGES
  //   });
  //   this.destroyRef.onDestroy(()=>{
  //     sub.unsubscribe();
  //   })
  // }


  get debugOutput() {
    console.log('[MessagesList] "debugOutput" binding re-evaluated.');
    return 'MessagesList Component Debug Output';
  }
}
