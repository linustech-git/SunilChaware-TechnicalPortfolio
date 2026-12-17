$utf8 = New-Object System.Text.UTF8Encoding($false)
$cp = [System.Text.Encoding]::GetEncoding(1252)
$files = Get-ChildItem src -Recurse -File -Include *.astro,*.css,*.ts
foreach ($f in $files) {
  $c = [System.IO.File]::ReadAllText($f.FullName, $utf8)
  if ($c -match '\u00E2\u20AC|\u00C3|\u00E2\u201D') { $c = $utf8.GetString($cp.GetBytes($c)) }
  if ($f.Extension -eq '.astro') {
    $c = $c -replace 'bg-white/(\d+)', 'bg-black/$1' -replace 'border-white/(\d+)', 'border-black/$1'
    $c = $c -replace 'group-hover:from-white', 'group-hover:from-[#b8780a]'
    $c = $c -replace 'text-(white|slate-50|slate-100|slate-200)\b', 'text-ink'
    $c = $c -replace 'text-slate-300\b', 'text-[#44444b]' -replace 'text-slate-400\b', 'text-[#5f5f66]' -replace 'text-slate-(500|600)\b', 'text-[#75757c]'
    $c = $c -replace 'text-yellow-(100|200|300|400|500)\b', 'text-gold'
    $c = $c -replace '(from|via|to)-slate-950', '$1-[#fffdf8]'
    $c = $c -replace 'bg-slate-950/(\d+)', 'bg-white/$1'
    $c = $c -replace 'shadow-black/(\d+)', 'shadow-stone-400/20'
  }
  [System.IO.File]::WriteAllText($f.FullName, $c, $utf8)
}
