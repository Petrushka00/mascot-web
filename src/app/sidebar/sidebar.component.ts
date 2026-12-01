import { Component, Input, Output, EventEmitter } from "@angular/core";
import { RouterLink, RouterLinkActive } from "@angular/router";

@Component({
  selector: 'app-sidebar',
  styleUrl: './sidebar.component.css',
  templateUrl: './sidebar.component.html',
  imports: [RouterLink, RouterLinkActive],
  standalone: true
})

export class SidebarComponent{

}

