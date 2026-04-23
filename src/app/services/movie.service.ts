import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { Movie, MovieDetails, SearchResponse } from '../models/movie.model';

@Injectable({
  providedIn: 'root'
})
export class MovieService {
  private http = inject(HttpClient);
  private readonly apiKey = 'dbb697b4';
  private readonly baseUrl = 'https://www.omdbapi.com/';

  searchMovies(query: string): Observable<Movie[]> {
    return this.http.get<SearchResponse>(`${this.baseUrl}?s=${query}&apikey=${this.apiKey}`)
      .pipe(
        map(response => response.Search || [])
      );
  }

  getMovieDetails(id: string): Observable<MovieDetails> {
    return this.http.get<MovieDetails>(`${this.baseUrl}?i=${id}&plot=full&apikey=${this.apiKey}`);
  }
}
