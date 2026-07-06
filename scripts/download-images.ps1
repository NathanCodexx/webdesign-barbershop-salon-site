# Download placeholder barber images
$ErrorActionPreference = "Stop"
$dest = Join-Path $PSScriptRoot "..\assets\images"
New-Item -ItemType Directory -Force -Path $dest | Out-Null

$images = @{
    "hero-shop.jpg"     = "https://images.unsplash.com/photo-1605497788245-3c047575d789?auto=format&fit=crop&w=900&h=1200&q=80"
    "about-barber.jpg"  = "https://images.unsplash.com/photo-1599351431202-1e0f0137899a?auto=format&fit=crop&w=800&q=80"
    "gallery-1.jpg"     = "https://images.unsplash.com/photo-1622286342621-4bd786c2447c?auto=format&fit=crop&w=600&h=600&q=80"
    "gallery-2.jpg"     = "https://images.unsplash.com/photo-1703792684940-a05aa0f1188f?auto=format&fit=crop&w=600&h=600&q=80"
    "gallery-3.jpg"     = "https://images.pexels.com/photos/769739/pexels-photo-769739.jpeg?auto=compress&cs=tinysrgb&w=600&h=600&fit=crop"
    "gallery-4.jpg"     = "https://images.unsplash.com/photo-1605497788245-3c047575d789?auto=format&fit=crop&w=600&h=600&q=80"
    "gallery-5.jpg"     = "https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&w=600&h=600&q=80"
    "gallery-6.jpg"     = "https://images.pexels.com/photos/2379005/pexels-photo-2379005.jpeg?auto=compress&cs=tinysrgb&w=600&h=600&fit=crop"
    "gallery-7.jpg"     = "https://images.pexels.com/photos/769728/pexels-photo-769728.jpeg?auto=compress&cs=tinysrgb&w=600&h=600&fit=crop"
    "gallery-8.jpg"     = "https://images.pexels.com/photos/3998427/pexels-photo-3998427.jpeg?auto=compress&cs=tinysrgb&w=600&h=600&fit=crop"
    "gallery-9.jpg"     = "https://images.pexels.com/photos/3998426/pexels-photo-3998426.jpeg?auto=compress&cs=tinysrgb&w=600&h=600&fit=crop"
    "gallery-10.jpg"    = "https://images.pexels.com/photos/769740/pexels-photo-769740.jpeg?auto=compress&cs=tinysrgb&w=600&h=600&fit=crop"
    "gallery-11.jpg"    = "https://images.unsplash.com/photo-1599351431202-1e0f0137899a?auto=format&fit=crop&w=600&h=600&q=80"
    "gallery-12.jpg"    = "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&h=600&q=80"
    "gallery-13.jpg"    = "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=600&h=600&q=80"
    "gallery-14.jpg"    = "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=600&h=600&q=80"
    "gallery-15.jpg"    = "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=600&h=600&q=80"
    "gallery-16.jpg"    = "https://images.pexels.com/photos/1183266/pexels-photo-1183266.jpeg?auto=compress&cs=tinysrgb&w=600&h=600&fit=crop"
    "gallery-17.jpg"    = "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=600&h=600&q=80"
    "gallery-18.jpg"    = "https://images.unsplash.com/photo-1531427186611-ecfd6d936c79?auto=format&fit=crop&w=600&h=600&q=80"
    "gallery-19.jpg"    = "https://images.unsplash.com/photo-1605497788245-3c047575d789?auto=format&fit=crop&w=600&h=600&q=80&crop=faces"
    "gallery-20.jpg"    = "https://images.unsplash.com/photo-1703792684940-a05aa0f1188f?auto=format&fit=crop&w=600&h=600&q=80&crop=top"
    "gallery-21.jpg"    = "https://images.unsplash.com/photo-1493256338651-d82f7acb2b38?auto=format&fit=crop&w=600&h=600&q=80"
    "barber-1.jpg"      = "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&h=800&q=80"
    "barber-2.jpg"      = "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=600&h=800&q=80"
    "barber-3.jpg"      = "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=600&h=800&q=80"
    "barber-4.jpg"      = "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=600&h=800&q=80"
}

foreach ($entry in $images.GetEnumerator()) {
    $out = Join-Path $dest $entry.Key
    Write-Host "Downloading $($entry.Key)..."
    try {
        Invoke-WebRequest -Uri $entry.Value -OutFile $out -UseBasicParsing
    } catch {
        $seed = [System.IO.Path]::GetFileNameWithoutExtension($entry.Key)
        $fallback = "https://picsum.photos/seed/$seed/800/800"
        Write-Host "  Fallback: $fallback"
        Invoke-WebRequest -Uri $fallback -OutFile $out -UseBasicParsing
    }
}

Write-Host "Done. Images saved to $dest"
