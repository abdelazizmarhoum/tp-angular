import { Component, signal, inject, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MovieService } from './services/movie.service';
import { Movie, MovieDetails } from './models/movie.model';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  private movieService = inject(MovieService);

  searchQuery = signal('Guardians');
  movies = signal<Movie[]>([]);
  selectedMovie = signal<MovieDetails | null>(null);
  isLoading = signal(false);
  isSearching = signal(false);
  error = signal<string | null>(null);

  constructor() {
    this.performSearch();
  }

  async onSearch() {
    if (!this.searchQuery().trim()) return;
    await this.performSearch();
  }

  private async performSearch() {
    this.isSearching.set(true);
    this.error.set(null);
    
    this.movieService.searchMovies(this.searchQuery()).subscribe({
      next: (results) => {
        this.movies.set(results);
        this.isSearching.set(false);
        if (results.length === 0) {
          this.error.set('No movies found for your search.');
        }
      },
      error: (err) => {
        this.error.set('Something went wrong. Please try again later.');
        this.isSearching.set(false);
      }
    });
  }

  async selectMovie(id: string) {
    this.isLoading.set(true);
    this.movieService.getMovieDetails(id).subscribe({
      next: (details) => {
        this.selectedMovie.set(details);
        this.isLoading.set(false);
        document.body.style.overflow = 'hidden'; // Prevent scrolling when modal is open
      },
      error: () => {
        this.isLoading.set(false);
        this.error.set('Could not fetch movie details.');
      }
    });
  }

  closeDetails() {
    this.selectedMovie.set(null);
    document.body.style.overflow = 'auto';
  }
}
