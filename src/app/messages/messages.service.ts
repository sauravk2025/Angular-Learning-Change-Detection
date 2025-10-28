import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
@Injectable({
  providedIn: 'root',
})
export class MessagesService {
  messages$ = new BehaviorSubject<string[]>([])
  private messages:string[] = []
  
  get allMessages()
  {
    return [...this.messages] //whenever we add new messgae and when we access new message if it was declared as allMessages = [...this.messages]; , it runs only once and this allMessages will not be updated more than once;
  }

  addMessage(message: string) {
    this.messages = [...this.messages,message]
    this.messages$.next([...this.messages]) // to emit the new updated data
  }
}