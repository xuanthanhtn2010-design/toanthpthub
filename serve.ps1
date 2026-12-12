param(
  [int]$Port = 8080
)

$Root = $PSScriptRoot
$BankPath = Join-Path $Root "server\data\practice_bank.json"
$Listener = New-Object System.Net.HttpListener
$Prefix = "http://localhost:$Port/"
$Listener.Prefixes.Add($Prefix)

$MimeTypes = @{
  ".html" = "text/html; charset=utf-8"
  ".css"  = "text/css; charset=utf-8"
  ".js"   = "application/javascript; charset=utf-8"
  ".json" = "application/json; charset=utf-8"
  ".svg"  = "image/svg+xml"
  ".png"  = "image/png"
  ".jpg"  = "image/jpeg"
  ".jpeg" = "image/jpeg"
  ".pdf"  = "application/pdf"
  ".txt"  = "text/plain; charset=utf-8"
  ".md"   = "text/markdown; charset=utf-8"
}

function Send-JsonResponse {
  param($Context, [int]$StatusCode, $Payload)
  $Json = $Payload | ConvertTo-Json -Depth 12 -Compress
  $Bytes = [System.Text.Encoding]::UTF8.GetBytes($Json)
  $Context.Response.StatusCode = $StatusCode
  $Context.Response.ContentType = "application/json; charset=utf-8"
  $Context.Response.ContentLength64 = $Bytes.Length
  $Context.Response.OutputStream.Write($Bytes, 0, $Bytes.Length)
}

function Get-PracticeBank {
  if (-not (Test-Path $BankPath)) { return $null }
  $Raw = [System.IO.File]::ReadAllText($BankPath, [System.Text.Encoding]::UTF8)
  return $Raw | ConvertFrom-Json
}

try {
  $Listener.Start()
  Write-Host "ToanTHPT Hub (Server + API) dang chay tai $Prefix (Nhan Ctrl+C de dung)"
  while ($Listener.IsListening) {
    $Context = $Listener.GetContext()
    $RequestPath = $Context.Request.Url.LocalPath
    $Method = $Context.Request.HttpMethod.ToUpperInvariant()

    if ($RequestPath -eq "/api/practice/bank" -and $Method -eq "GET") {
      $Bank = Get-PracticeBank
      if ($null -eq $Bank) {
        Send-JsonResponse -Context $Context -StatusCode 404 -Payload @{ error = "Bank not found" }
      } else {
        $Counts = @{}
        foreach ($q in $Bank.questions) {
          if (-not $Counts.ContainsKey($q.lessonId)) { $Counts[$q.lessonId] = 0 }
          $Counts[$q.lessonId] = [int]$Counts[$q.lessonId] + 1
        }
        Send-JsonResponse -Context $Context -StatusCode 200 -Payload @{
          version = $Bank.version
          source = $Bank.source
          totalQuestions = $Bank.questions.Count
          countsByLesson = $Counts
        }
      }
      $Context.Response.Close()
      continue
    }

    if ($RequestPath -eq "/api/practice/generate" -and $Method -eq "POST") {
      $Reader = New-Object System.IO.StreamReader($Context.Request.InputStream, [System.Text.Encoding]::UTF8)
      $BodyText = $Reader.ReadToEnd()
      $Reader.Close()

      $Req = $null
      try { $Req = $BodyText | ConvertFrom-Json } catch { $Req = $null }
      $LessonIds = @()
      if ($null -ne $Req -and $null -ne $Req.lessonIds) {
        $LessonIds = @($Req.lessonIds | ForEach-Object { [string]$_ })
      }
      $TargetCount = 15
      if ($null -ne $Req -and $null -ne $Req.count -and [int]$Req.count -gt 0) {
        $TargetCount = [Math]::Min([int]$Req.count, 30)
      }

      $Bank = Get-PracticeBank
      if ($null -eq $Bank) {
        Send-JsonResponse -Context $Context -StatusCode 500 -Payload @{ error = "Practice bank missing" }
        $Context.Response.Close()
        continue
      }

      if ($LessonIds.Count -eq 0) {
        Send-JsonResponse -Context $Context -StatusCode 400 -Payload @{ error = "Vui long chon it nhat 1 bai hoc de on tap." }
        $Context.Response.Close()
        continue
      }

      $LessonSet = New-Object 'System.Collections.Generic.HashSet[string]'
      foreach ($lid in $LessonIds) { [void]$LessonSet.Add($lid) }

      $Exact = @()
      $GroupSet = New-Object 'System.Collections.Generic.HashSet[string]'
      foreach ($q in $Bank.questions) {
        if ($LessonSet.Contains($q.lessonId)) {
          $Exact += $q
          if ($q.groupId) { [void]$GroupSet.Add($q.groupId) }
        }
      }

      # Shuffle exact matches
      $Rng = New-Object System.Random
      $ExactShuffled = $Exact | Sort-Object { $Rng.Next() }

      $Selected = New-Object System.Collections.ArrayList
      $UsedIds = New-Object 'System.Collections.Generic.HashSet[string]'

      # Round-robin pick across selected lessons first so multiple lessons are evenly represented
      $ByLesson = @{}
      foreach ($q in $ExactShuffled) {
        if (-not $ByLesson.ContainsKey($q.lessonId)) {
          $ByLesson[$q.lessonId] = New-Object System.Collections.ArrayList
        }
        [void]$ByLesson[$q.lessonId].Add($q)
      }

      $HasMore = $true
      while ($Selected.Count -lt $TargetCount -and $HasMore) {
        $HasMore = $false
        foreach ($lid in ($LessonIds | Sort-Object { $Rng.Next() })) {
          if ($Selected.Count -ge $TargetCount) { break }
          if ($ByLesson.ContainsKey($lid) -and $ByLesson[$lid].Count -gt 0) {
            $item = $ByLesson[$lid][0]
            $ByLesson[$lid].RemoveAt(0)
            [void]$Selected.Add(@{
              id = $item.id
              lessonId = $item.lessonId
              groupId = $item.groupId
              type = $item.type
              stem = $item.stem
              options = $item.options
              answer = $item.answer
              explanation = $item.explanation
              isSupplemented = $false
            })
            [void]$UsedIds.Add($item.id)
            $HasMore = $true
          }
        }
      }

      $ExactCount = $Selected.Count
      $SupplementedCount = 0

      if ($Selected.Count -lt $TargetCount) {
        $SameGroup = @($Bank.questions | Where-Object { (-not $UsedIds.Contains($_.id)) -and $GroupSet.Contains($_.groupId) } | Sort-Object { $Rng.Next() })
        foreach ($item in $SameGroup) {
          if ($Selected.Count -ge $TargetCount) { break }
          [void]$Selected.Add(@{
            id = $item.id
            lessonId = $item.lessonId
            groupId = $item.groupId
            type = $item.type
            stem = $item.stem
            options = $item.options
            answer = $item.answer
            explanation = $item.explanation
            isSupplemented = $true
          })
          [void]$UsedIds.Add($item.id)
          $SupplementedCount++
        }
      }

      if ($Selected.Count -lt $TargetCount) {
        $AnyRest = @($Bank.questions | Where-Object { -not $UsedIds.Contains($_.id) } | Sort-Object { $Rng.Next() })
        foreach ($item in $AnyRest) {
          if ($Selected.Count -ge $TargetCount) { break }
          [void]$Selected.Add(@{
            id = $item.id
            lessonId = $item.lessonId
            groupId = $item.groupId
            type = $item.type
            stem = $item.stem
            options = $item.options
            answer = $item.answer
            explanation = $item.explanation
            isSupplemented = $true
          })
          [void]$UsedIds.Add($item.id)
          $SupplementedCount++
        }
      }

      # Re-number 1..N
      $FinalList = @()
      $Num = 1
      foreach ($item in $Selected) {
        $item["number"] = $Num
        $FinalList += $item
        $Num++
      }

      Send-JsonResponse -Context $Context -StatusCode 200 -Payload @{
        source = "server"
        requestedLessons = $LessonIds
        totalQuestions = $FinalList.Count
        exactCount = $ExactCount
        supplementedCount = $SupplementedCount
        questions = $FinalList
      }
      $Context.Response.Close()
      continue
    }

    if ($RequestPath -eq "/") { $RequestPath = "/index.html" }

    $SafeRel = $RequestPath.TrimStart("/").Replace("/", "\")
    $FilePath = [System.IO.Path]::GetFullPath((Join-Path $Root $SafeRel))

    if (-not $FilePath.StartsWith($Root, [System.StringComparison]::OrdinalIgnoreCase)) {
      $Context.Response.StatusCode = 403
      $Context.Response.Close()
      continue
    }

    if ((Test-Path $FilePath) -and -not (Get-Item $FilePath).PSIsContainer) {
      $Ext = [System.IO.Path]::GetExtension($FilePath).ToLowerInvariant()
      $ContentType = if ($MimeTypes.ContainsKey($Ext)) { $MimeTypes[$Ext] } else { "application/octet-stream" }
      $Bytes = [System.IO.File]::ReadAllBytes($FilePath)
      $Context.Response.ContentType = $ContentType
      $Context.Response.ContentLength64 = $Bytes.Length
      $Context.Response.OutputStream.Write($Bytes, 0, $Bytes.Length)
    } else {
      $Context.Response.StatusCode = 404
      $NotFound = [System.Text.Encoding]::UTF8.GetBytes("404 Not Found")
      $Context.Response.OutputStream.Write($NotFound, 0, $NotFound.Length)
    }
    $Context.Response.Close()
  }
} finally {
  if ($Listener.IsListening) { $Listener.Stop() }
  $Listener.Close()
}
