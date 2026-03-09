<?php

namespace App\Providers;

use Illuminate\Support\ServiceProvider;
use Illuminate\Support\Facades\URL;

class AppServiceProvider extends ServiceProvider
{
    /**
     * Register any application services.
     */
    public function register(): void
    {
        //
    }

    /**
     * Bootstrap any application services.
     */
    public function boot(): void
    {
      //forzamos el https al estar en modo produccion
      if (config('app.env') === 'production' || config('app.env') === 'staging') {
        URL::forceScheme('https');
      }
    }
}
