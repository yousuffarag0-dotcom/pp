import { Component, inject, Input } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { FlowbiteService } from '../../../core/services/flowbite/flowbite.service';
import { initFlowbite } from 'flowbite';

@Component({
  selector: 'app-navber',
  imports: [RouterLink , RouterLinkActive],
  templateUrl: './navber.component.html',
  styleUrl: './navber.component.css',
})
export class NavberComponent {
  @Input({required:true}) islogin !:boolean ; 
  

  private readonly flowbiteService = inject(FlowbiteService)
  ngOnInit(): void {
    this.flowbiteService.loadFlowbite((flowbite) => {
      initFlowbite();
    });
  }
}
