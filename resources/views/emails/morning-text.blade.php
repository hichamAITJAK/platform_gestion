Today in your workspace

@foreach ($items as $it)
- {{ $it['text'] }}
  {{ $base.$it['href'] }}
@endforeach

Open your workspace: {{ $base }}
