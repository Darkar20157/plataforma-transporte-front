import { Component } from '@angular/core';
import { LoadingService } from '../../../core/services/loading.service';

@Component({
  selector: 'app-loading',
  standalone: false,
  templateUrl: './loading.component.html',
  styleUrl: './loading.component.scss'
})
export class LoadingComponent {
  
  isLoading = false;

  constructor(private loadingService: LoadingService){
  }

  ngOnInit(){{
    this.loadingService.loading$.subscribe(state => {
      this.isLoading = state
    })
  }}

}
