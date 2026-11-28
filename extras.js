/* STR extras: more tasks, quiz, 100 interview Q&A, favorites + history, global search.
   Loaded before the main script; the main script calls STR_X.init(api) once the app exists. */
(function(){
const X=window.STR_X={};
let A=null;

/* ---------- 60 more tasks: [task, PowerShell, CMD, Bash, Nushell, Python] ---------- */
X.cmp=[
["Show current user's home folder","$HOME","echo %USERPROFILE%","echo $HOME","$nu.home-path","import os; os.path.expanduser('~')"],
["Show the PATH","$env:PATH -split ';'","echo %PATH%","echo $PATH | tr ':' '\\n'","$env.PATH","import os; os.environ['PATH'].split(os.pathsep)"],
["Find where a program lives","Get-Command git | Select-Object Source","where git","which git","which git","import shutil; shutil.which('git')"],
["Show only file names","Get-ChildItem -Name","dir /b","ls","ls | get name","import os; os.listdir('.')"],
["List only folders","Get-ChildItem -Directory","dir /ad","ls -d */","ls | where type == dir","import os; [d for d in os.listdir('.') if os.path.isdir(d)]"],
["List only files","Get-ChildItem -File","dir /a-d","find . -maxdepth 1 -type f","ls | where type == file","import os; [f for f in os.listdir('.') if os.path.isfile(f)]"],
["Check if a file exists","Test-Path todo.txt","if exist todo.txt echo yes","test -f todo.txt && echo yes","('todo.txt' | path exists)","import os; os.path.exists('todo.txt')"],
["Copy a folder with contents","Copy-Item Documents Backup -Recurse","xcopy Documents Backup /e /i","cp -r Documents Backup","cp -r Documents Backup",""],
["Delete all .tmp files","Remove-Item *.tmp","del *.tmp","rm *.tmp","rm *.tmp",""],
["Show file size in bytes","(Get-Item todo.txt).Length","for %f in (todo.txt) do @echo %~zf","stat -c %s todo.txt","ls todo.txt | get size","import os; os.path.getsize('todo.txt')"],
["Show file modified time","(Get-Item todo.txt).LastWriteTime","dir todo.txt","stat -c %y todo.txt","ls todo.txt | get modified",""],
["Show last 10 lines","Get-Content log.txt -Tail 10","powershell -c \"gc log.txt -Tail 10\"","tail -n 10 log.txt","open log.txt | lines | last 10","open('log.txt').readlines()[-10:]"],
["Follow a growing log","Get-Content log.txt -Wait","","tail -f log.txt","",""],
["Count words in a folder's files","Get-Content *.txt | Measure-Object -Word","","cat *.txt | wc -w","",""],
["Show a file in hex","Format-Hex todo.txt","certutil -encodehex todo.txt out.hex","xxd todo.txt","open todo.txt --raw | into binary",""],
["File checksum (SHA-256)","Get-FileHash todo.txt","certutil -hashfile todo.txt SHA256","sha256sum todo.txt","open todo.txt --raw | hash sha256","import hashlib; hashlib.sha256(open('todo.txt','rb').read()).hexdigest()"],
["Show first matching line only","Select-String ERROR log.txt | Select-Object -First 1","findstr /n ERROR log.txt","grep -m 1 ERROR log.txt","open log.txt | lines | where $it =~ ERROR | first",""],
["Search all files in a folder","Select-String -Path *.txt -Pattern todo","findstr /s /i todo *.txt","grep -ri todo .","","" ],
["Search with a regular expression","Select-String -Pattern '\\d{3}' log.txt","findstr /r \"[0-9][0-9][0-9]\" log.txt","grep -E '[0-9]{3}' log.txt","open log.txt | lines | where $it =~ '\\d{3}'","import re; [l for l in open('log.txt') if re.search(r'\\d{3}', l)]"],
["Show line count per file","Get-ChildItem *.txt | ForEach-Object { $_.Name, (Get-Content $_).Count }","for %f in (*.txt) do @find /c /v \"\" %f","wc -l *.txt","",""],
["Join two files","Get-Content a.txt, b.txt | Set-Content c.txt","copy a.txt+b.txt c.txt","cat a.txt b.txt > c.txt","[(open a.txt) (open b.txt)] | str join | save c.txt",""],
["Show lines 5 to 10","Get-Content log.txt | Select-Object -Skip 4 -First 6","","sed -n '5,10p' log.txt","open log.txt | lines | skip 4 | first 6","open('log.txt').readlines()[4:10]"],
["Trim and clean blank lines","(Get-Content log.txt) -ne ''","findstr /r /v \"^$\" log.txt","grep -v '^$' log.txt","open log.txt | lines | where $it != ''","[l for l in open('log.txt') if l.strip()]"],
["Reverse the lines","Get-Content log.txt | Sort-Object -Descending","","tac log.txt","open log.txt | lines | reverse","open('log.txt').readlines()[::-1]"],
["Show unique sorted values","Get-Content log.txt | Sort-Object -Unique","sort log.txt","sort -u log.txt","open log.txt | lines | uniq | sort","sorted(set(open('log.txt')))"],
["Split text on a comma","'a,b,c' -split ','","","echo 'a,b,c' | tr ',' '\\n'","'a,b,c' | split row ','","'a,b,c'.split(',')"],
["Join items with a comma","'a','b','c' -join ','","","paste -sd, <<< $'a\\nb\\nc'","['a' 'b' 'c'] | str join ','","','.join(['a','b','c'])"],
["Get the length of a string","'hello'.Length","","echo ${#var}","'hello' | str length","len('hello')"],
["Lowercase text","'HELLO'.ToLower()","","echo HELLO | tr A-Z a-z","'HELLO' | str downcase","'HELLO'.lower()"],
["Check if text contains a word","'hello world' -like '*world*'","","[[ 'hello world' == *world* ]] && echo yes","'hello world' | str contains 'world'","'world' in 'hello world'"],
["Show the current time only","Get-Date -Format HH:mm:ss","echo %time%","date +%T","date now | format date '%T'","import datetime; datetime.datetime.now().strftime('%H:%M:%S')"],
["Date 7 days ago","(Get-Date).AddDays(-7)","","date -d '7 days ago'","(date now) - 7day","import datetime; datetime.datetime.now()-datetime.timedelta(days=7)"],
["Wait for a few seconds","Start-Sleep -Seconds 3","timeout /t 3","sleep 3","sleep 3sec","import time; time.sleep(3)"],
["Run a command many times","1..5 | ForEach-Object { echo hi }","for /l %i in (1,1,5) do @echo hi","for i in {1..5}; do echo hi; done","1..5 | each { echo hi }","[print('hi') for _ in range(5)]"],
["Loop over files","foreach ($f in Get-ChildItem *.txt) { $f.Name }","for %f in (*.txt) do @echo %f","for f in *.txt; do echo $f; done","ls *.txt | each { $in.name }","import glob; [print(f) for f in glob.glob('*.txt')]"],
["If a number is bigger","if (5 -gt 3) { 'yes' }","if 5 GTR 3 echo yes","[ 5 -gt 3 ] && echo yes","if 5 > 3 { 'yes' }","'yes' if 5 > 3 else 'no'"],
["Read the last exit code","$LASTEXITCODE","echo %errorlevel%","echo $?","$env.LAST_EXIT_CODE",""],
["Hide error messages","Get-Item nope -ErrorAction SilentlyContinue","dir nope 2>nul","ls nope 2>/dev/null","do -i { ls nope }",""],
["Send errors to a file","Get-Item nope 2> err.txt","dir nope 2> err.txt","ls nope 2> err.txt","",""],
["Run in the background","Start-Job { Start-Sleep 10 }","start /b timeout /t 10","sleep 10 &","job spawn { sleep 10sec }",""],
["Show background jobs","Get-Job","","jobs","job list",""],
["Show listening ports","Get-NetTCPConnection -State Listen","netstat -an | find \"LISTENING\"","ss -ltn","",""],
["Show network adapters","Get-NetAdapter","ipconfig /all","ip addr","sys net",""],
["Show the routing table","Get-NetRoute","route print","ip route","",""],
["Flush the DNS cache","Clear-DnsClientCache","ipconfig /flushdns","resolvectl flush-caches","",""],
["Download a file","Invoke-WebRequest https://example.com -OutFile page.html","curl -o page.html https://example.com","curl -o page.html https://example.com","http get https://example.com | save page.html","import urllib.request; urllib.request.urlretrieve('https://example.com','page.html')"],
["Show HTTP headers only","(Invoke-WebRequest https://example.com).Headers","curl -I https://example.com","curl -I https://example.com","http get -f https://example.com | get headers",""],
["Parse JSON text","'{\"a\":1}' | ConvertFrom-Json","","echo '{\"a\":1}' | jq .a","'{\"a\":1}' | from json","import json; json.loads('{\"a\":1}')"],
["Read one JSON field","(Get-Content data.json | ConvertFrom-Json).name","","jq .name data.json","open data.json | get name","import json; json.load(open('data.json'))['name']"],
["Convert CSV to JSON","Import-Csv report.csv | ConvertTo-Json","","python3 -c \"import csv,json;print(json.dumps(list(csv.DictReader(open('report.csv')))))\"","open report.csv | to json",""],
["Count rows in a CSV","(Import-Csv report.csv).Count","","tail -n +2 report.csv | wc -l","open report.csv | length","import csv; len(list(csv.DictReader(open('report.csv'))))"],
["Average of a column","Import-Csv report.csv | Measure-Object score -Average","","awk -F, 'NR>1{s+=$2;n++}END{print s/n}' report.csv","open report.csv | get score | math avg",""],
["Show services that are running","Get-Service | Where-Object Status -eq Running","sc query","systemctl list-units --type=service --state=running","",""],
["Start a service","Start-Service Spooler","net start Spooler","sudo systemctl start nginx","",""],
["Stop a service","Stop-Service Spooler","net stop Spooler","sudo systemctl stop nginx","",""],
["Show installed programs","Get-Package","wmic product get name","dpkg -l","",""],
["Install a package","winget install Git.Git","winget install Git.Git","sudo apt install git","",""],
["Show uptime","(Get-Date) - (gcim Win32_OperatingSystem).LastBootUpTime","net stats workstation","uptime","sys host | get uptime",""],
["Schedule a task","Register-ScheduledTask -TaskName Demo -Action (New-ScheduledTaskAction -Execute notepad)","schtasks /create /tn Demo /tr notepad /sc daily","crontab -e","",""],
["Restart the computer","Restart-Computer","shutdown /r /t 0","sudo reboot","",""],
["Shut down the computer","Stop-Computer","shutdown /s /t 0","sudo shutdown now","",""],
["Show who is logged in","query user","query user","who","",""],
["Create a new user","New-LocalUser Demo","net user Demo /add","sudo useradd demo","",""],
["Show environment variable names only","Get-ChildItem Env: | Select-Object Name","set","printenv | cut -d= -f1","$env | columns","import os; list(os.environ)"],
["Run a command as administrator","Start-Process pwsh -Verb RunAs","runas /user:Administrator cmd","sudo ls","",""],
["Open a folder in the file manager","Invoke-Item .","start .","xdg-open .","start .","import os; os.startfile('.')"],
["Copy text to the clipboard","'hi' | Set-Clipboard","echo hi | clip","echo hi | xclip -sel clip","'hi' | clip",""],
];

/* ---------- 100 interview questions: [category, question, answer] ---------- */
X.interview=[
/* PowerShell (25) */
["PowerShell","What is PowerShell and how does it differ from CMD?","PowerShell is an object-based shell and scripting language built on .NET. Commands pass rich objects down the pipeline, while CMD passes plain text and has very limited scripting."],
["PowerShell","What is a cmdlet?","A cmdlet is a built-in command named Verb-Noun, such as Get-Process or Set-Location. Cmdlets are .NET classes that take parameters and emit objects."],
["PowerShell","How does the PowerShell pipeline work?","Each command sends .NET objects to the next one. You can use properties directly, for example Get-Process | Sort-Object CPU, without parsing any text."],
["PowerShell","How do you learn what a command does?","Use Get-Help <name> (add -Examples or -Full), Get-Command to find commands, and Get-Member to see an object's properties and methods. Update-Help downloads the latest help files."],
["PowerShell","Windows PowerShell 5.1 vs PowerShell 7: what changed?","5.1 (powershell.exe) is Windows-only and built on .NET Framework. PowerShell 7 (pwsh) is cross-platform, built on modern .NET, faster, and adds features like ternary operators, ForEach-Object -Parallel and pipeline chain operators."],
["PowerShell","What is the execution policy?","A safety setting that controls which scripts may run (Restricted, RemoteSigned, AllSigned, Bypass). Change it with Set-ExecutionPolicy. It is a guard against accidents, not a security boundary."],
["PowerShell","How do variables work?","Variables start with $ and are dynamically typed: $name = 'Ava'. You can force a type with [int]$n = 5. $_ (or $PSItem) is the current pipeline object."],
["PowerShell","Where-Object vs ForEach-Object?","Where-Object filters: it keeps the objects that match a condition. ForEach-Object transforms or acts on each object, running a script block once per item."],
["PowerShell","What are PowerShell's comparison operators?","They are words, not symbols: -eq, -ne, -gt, -lt, -ge, -le, -like (wildcards), -match (regex), -contains, -in. Using = would assign instead of compare."],
["PowerShell","Write-Host vs Write-Output?","Write-Output sends objects to the pipeline so other commands can use them. Write-Host writes straight to the screen and the data cannot be piped on."],
["PowerShell","Select-Object vs Where-Object?","Select-Object chooses properties or how many items to keep (-First, -Last, -Property). Where-Object chooses which items to keep based on a test."],
["PowerShell","How do you list an object's properties and methods?","Pipe it to Get-Member, for example Get-Process | Get-Member. Use Format-List * to see every property value."],
["PowerShell","What is splatting?","Putting parameters in a hashtable and passing it with @: $p = @{Path='a.txt'; Force=$true}; Remove-Item @p. It keeps long commands readable."],
["PowerShell","How do modules work?","A module packages commands. Import-Module loads one, Get-Module -ListAvailable shows what is installed, and Install-Module downloads from the PowerShell Gallery."],
["PowerShell","How does PowerShell remoting work?","Enter-PSSession gives an interactive remote prompt and Invoke-Command runs commands on many machines. It uses WinRM, or SSH in PowerShell 7."],
["PowerShell","How do you handle errors?","Use try { } catch { } finally { }. Non-terminating errors need -ErrorAction Stop (or $ErrorActionPreference = 'Stop') to be caught. $Error holds the history."],
["PowerShell","How do you write a function with parameters?","function Get-Thing { param([Parameter(Mandatory)][string]$Name) ... }. Add [CmdletBinding()] for -Verbose, -ErrorAction and other common parameters."],
["PowerShell","Arrays vs hashtables?","An array @(1,2,3) is an ordered list read by index. A hashtable @{Name='Ava'; Age=30} stores key-value pairs read by key."],
["PowerShell","What are aliases?","Short names for cmdlets, such as ls for Get-ChildItem and % for ForEach-Object. Get-Alias lists them. Use full names in shared scripts for clarity."],
["PowerShell","What is the $PROFILE?","A script that runs when PowerShell starts. Put aliases, functions and prompt settings there. $PROFILE shows its path."],
["PowerShell","Why should Format-* be last in a pipeline?","Format-Table and Format-List turn objects into display-only formatting data. Anything after them can no longer use the original properties."],
["PowerShell","How do background jobs work?","Start-Job runs a script block in another process, Get-Job lists jobs and Receive-Job collects the output. PowerShell 7 also has ForEach-Object -Parallel and the & background operator."],
["PowerShell","How do you work with JSON and CSV?","Import-Csv and Export-Csv read and write tables. ConvertTo-Json and ConvertFrom-Json move between objects and JSON text."],
["PowerShell","What are PowerShell providers and drives?","Providers expose data stores as drives. You can cd HKLM: to browse the registry, Env: for environment variables and Cert: for certificates. Get-PSDrive lists them."],
["PowerShell","How do you preview a destructive command?","Add -WhatIf to show what would happen without doing it, or -Confirm to be asked first. Many cmdlets that change things support both."],
/* CMD (25) */
["CMD","What is CMD?","cmd.exe is the classic Windows command interpreter. It runs built-in commands and batch files and handles text only, with no object pipeline."],
["CMD","What is a batch file?","A text file ending in .bat or .cmd containing CMD commands that run in order. Start it with @echo off to hide the commands being echoed."],
["CMD","What does %var% mean and what is %%i?","%var% expands an environment variable. In a batch file's for loop the loop variable is written %%i; at the prompt it is just %i."],
["CMD","How does redirection work in CMD?","> writes output to a file (replacing it), >> appends, < reads input from a file, and 2>&1 sends errors to the same place as normal output. >nul discards output."],
["CMD","What do &, && and || do?","A & B runs both. A && B runs B only if A succeeded. A || B runs B only if A failed."],
["CMD","Useful dir switches?","/s searches subfolders, /b prints bare names, /a filters by attribute (for example /ad for folders), /o sorts (for example /o:s by size) and /p pauses each page."],
["CMD","copy vs xcopy vs robocopy?","copy handles single files, xcopy copies trees (it is deprecated), and robocopy is the robust modern tool with retries, mirroring and logging."],
["CMD","del vs rd?","del removes files. rd (rmdir) removes folders; rd /s /q removes a folder with everything inside without asking."],
["CMD","set vs setx?","set changes a variable only for the current window. setx stores it permanently for future windows but not the current one."],
["CMD","How does CMD find programs?","It searches the current folder, then each folder in %PATH% using the extensions in %PATHEXT%. The where command shows which file would run."],
["CMD","How do you list and end processes?","tasklist lists processes and taskkill /IM name.exe /F (or /PID n) ends one. Add /T to end child processes as well."],
["CMD","What does ipconfig do?","It shows network settings. ipconfig /all gives full details, /flushdns clears the DNS cache and /release then /renew refresh a DHCP address."],
["CMD","Which tools check the network?","ping tests reachability, tracert shows the route, nslookup queries DNS and netstat -ano lists connections with their process IDs."],
["CMD","find vs findstr?","find searches for a fixed string. findstr supports regular expressions, multiple patterns, /s recursion and /i case-insensitive search."],
["CMD","How does for /f work?","It loops over lines or tokens from a file or command output: for /f \"tokens=1,2 delims=,\" %a in (data.csv) do echo %a %b."],
["CMD","How do you test conditions?","if exist file, if \"%a%\"==\"x\", if errorlevel 1 and if %n% GTR 5 are the common forms. Add else after the closing parenthesis on the same line."],
["CMD","call vs start in a batch file?","call runs another batch file and returns to the caller. start launches a program in a new window (or in the background) and does not wait unless you add /wait."],
["CMD","How do labels and goto work?","A line like :done is a label and goto done jumps to it. goto :eof ends the script or function. This is how batch files imitate loops and functions."],
["CMD","What are pushd and popd?","pushd saves the current folder and moves to another one (and maps a temporary drive for UNC paths). popd returns to the saved folder."],
["CMD","Which commands repair a system?","sfc /scannow checks protected system files, chkdsk checks a disk and DISM /Online /Cleanup-Image /RestoreHealth repairs the Windows image. Run them as administrator."],
["CMD","What does attrib do?","It shows or changes file attributes: attrib +r file sets read-only, +h hides it, -h unhides it and +s marks it as a system file."],
["CMD","What is delayed expansion?","Normally %var% is expanded when a block is parsed. With setlocal enabledelayedexpansion, !var! is expanded when it runs, which loops and if-blocks need to see updated values."],
["CMD","How do you run as administrator?","Open the terminal with Run as administrator. runas /user:name runs a program as another account, and net session fails quietly when you are not elevated, which scripts use as a check."],
["CMD","Why does cd not change drives?","Use cd /d D:\\folder to change the drive and folder together. Typing just D: switches the drive but keeps that drive's last folder."],
["CMD","What are CMD's main limits?","No objects, weak arithmetic and string handling, awkward quoting, and a line limit of about 8,191 characters. For new automation, PowerShell is usually the better choice."],
/* Bash (25) */
["Bash","What is Bash?","Bash (Bourne Again Shell) is the default shell on most Linux systems and older macOS releases. It is both an interactive command line and a scripting language."],
["Bash","Shell vs terminal?","The terminal is the window that shows text. The shell (Bash, Zsh, PowerShell) is the program inside it that reads and runs your commands."],
["Bash","Absolute vs relative paths?","An absolute path starts at the root (/home/dev/a.txt). A relative path starts at the current folder (docs/a.txt). ~ is your home, . is here and .. is the parent."],
["Bash","How do Linux permissions work?","Each file has read, write and execute bits for owner, group and others. chmod 755 file gives rwxr-xr-x, and chmod +x makes a script runnable."],
["Bash","How do pipes and redirection work?","| sends one command's output to the next. > writes to a file, >> appends, < reads from a file and 2>&1 merges errors into normal output."],
["Bash","Useful grep options?","-i ignores case, -r searches folders, -n shows line numbers, -v inverts the match, -c counts matches and -E enables extended regex."],
["Bash","find vs locate?","find walks the real file system and can filter by name, type, size and time (and run commands on results). locate searches a prebuilt index, which is faster but can be out of date."],
["Bash","What is $? and how do && and || use it?","$? is the exit code of the last command (0 means success). A && B runs B only on success and A || B runs B only on failure."],
["Bash","Single vs double quotes?","Single quotes keep everything literal. Double quotes still expand $variables, $(commands) and backslash escapes. Always quote variables that may contain spaces."],
["Bash","Shell variable vs environment variable?","A plain variable exists only in the current shell. export makes it an environment variable that child processes inherit."],
["Bash","What is a shebang?","The first line of a script, such as #!/usr/bin/env bash, tells the system which interpreter runs it. Combine it with chmod +x to run the script directly."],
["Bash","How do you manage processes?","ps and top list them, kill PID sends SIGTERM (kill -9 sends SIGKILL), & runs a command in the background, jobs lists them and fg or bg moves them."],
["Bash","Symbolic link vs hard link?","A symbolic link (ln -s) is a pointer to a path and breaks if the target moves. A hard link is another name for the same data and survives the original name being removed."],
["Bash","What are sed and awk for?","sed edits streams, most often with substitution: sed 's/old/new/g'. awk processes columns: awk -F, '{print $2}' prints the second field."],
["Bash","What does xargs do?","It turns lines from input into arguments for another command, for example find . -name '*.tmp' | xargs rm. Use -0 with find -print0 for names with spaces."],
["Bash","Globbing vs regular expressions?","Globs (*, ?, [abc]) are expanded by the shell to match file names. Regular expressions are used by tools like grep and sed to match text."],
["Bash","How does cron work?","cron runs commands on a schedule defined in a crontab (crontab -e). The five fields are minute, hour, day of month, month and day of week."],
["Bash","How do you create and extract tar archives?","tar -czvf out.tar.gz folder creates a gzip archive and tar -xzvf out.tar.gz extracts it. c is create, x extract, z gzip, v verbose and f file."],
["Bash","Which commands read files?","cat prints everything, less pages through it, head and tail show the start and end, and tail -f follows a growing log."],
["Bash","sudo vs su?","sudo runs one command with administrator rights after your own password. su switches to another user's shell and needs that user's password."],
["Bash","What is command substitution?","$(command) runs a command and inserts its output, for example today=$(date +%F). It replaces the older backtick form."],
["Bash","What does set -euo pipefail do?","It makes a script stricter: -e exits on errors, -u treats unset variables as errors and -o pipefail fails a pipeline if any part fails."],
["Bash","Alias vs function?","An alias is a simple text shortcut for a command. A function can take arguments, contain logic and be reused in scripts."],
["Bash","How do you check disk usage?","df -h shows free space per file system and du -sh folder shows the size of a folder. du -h --max-depth=1 breaks it down by subfolder."],
["Bash","How do you connect to another machine?","ssh user@host opens a remote shell and scp or rsync copy files. Key-based login with ssh-keygen and ssh-copy-id avoids passwords."],
/* Concepts (25) */
["Concepts","Shell vs kernel?","The kernel is the core of the operating system that manages hardware and processes. The shell is a user program that talks to the kernel on your behalf."],
["Concepts","What are stdin, stdout and stderr?","The three standard streams: input (0), normal output (1) and error output (2). Redirection and pipes connect them to files or other programs."],
["Concepts","What is the PATH?","An ordered list of folders the shell searches for programs. If a tool is not found, check that its folder is in the PATH."],
["Concepts","Text pipelines vs object pipelines?","Bash and CMD pass text, so you cut and match columns. PowerShell and Nushell pass structured data, so you filter by property name."],
["Concepts","What are exit codes?","A number a program returns when it ends: 0 means success and anything else means an error. Scripts use them to decide what to do next."],
["Concepts","Windows vs Linux paths?","Windows uses drive letters and backslashes (C:\\Users\\dev) and is case-insensitive. Linux has one root, uses forward slashes and is case-sensitive."],
["Concepts","What is WSL?","Windows Subsystem for Linux runs a real Linux environment inside Windows. You get Bash and Linux tools, and can reach Windows files under /mnt/c."],
["Concepts","WSL vs Cygwin vs Git Bash?","WSL runs actual Linux binaries. Cygwin and Git Bash are Windows programs that provide a Unix-like layer, so tools are compiled for Windows."],
["Concepts","What is the staging area in Git?","A holding area between your files and a commit. git add chooses what goes into the next snapshot and git commit saves it."],
["Concepts","git merge vs git rebase?","Merge joins two histories with a merge commit and keeps the real timeline. Rebase replays your commits on top of another branch for a straight history; avoid rebasing shared branches."],
["Concepts","What is Nushell?","A modern shell that treats data as tables. ls returns a table you can filter with where and sort with sort-by, similar to PowerShell's objects."],
["Concepts","Why use the command line instead of a GUI?","It is scriptable, repeatable, fast for bulk work, works over SSH and can be logged and shared as text."],
["Concepts","Interactive use vs scripting?","Interactive use is typing and reading results. Scripting saves commands in a file so they can be rerun, scheduled and shared, which needs error handling and clear output."],
["Concepts","What is a regular expression?","A pattern language for matching text, such as ^ERROR.*\\d{3}$. grep, sed, Select-String and findstr /r all use some form of it."],
["Concepts","What does idempotent mean for scripts?","Running it twice gives the same result as running it once, for example mkdir -p or checking whether a file exists first. It makes automation safe to retry."],
["Concepts","What is least privilege?","Run with only the rights a task needs. Use a normal account day to day and elevate (sudo, Run as administrator) only for specific commands."],
["Concepts","How do you rehearse a risky command?","Use dry-run options (-WhatIf, --dry-run, -n), list first with ls or Get-ChildItem, and run the same pattern without the delete. This sandbox is a safe place to practise."],
["Concepts","CRLF vs LF line endings?","Windows ends lines with CR+LF and Linux with LF only. Mixed endings can break scripts with errors like \"bad interpreter\"; fix them with dos2unix or your editor."],
["Concepts","What is character encoding?","The way text becomes bytes. UTF-8 is the modern default; mismatches show up as garbled characters. PowerShell 7 writes UTF-8 without BOM by default."],
["Concepts","What are SSH keys?","A public and private key pair. You put the public key on the server and keep the private key secret, which lets you log in without sending a password."],
["Concepts","What is a package manager?","A tool that installs and updates software: winget and choco on Windows, apt and dnf on Linux, brew on macOS. It resolves dependencies for you."],
["Concepts","How do you read JSON in a shell?","jq on Bash (jq .name data.json), ConvertFrom-Json in PowerShell and from json in Nushell. Avoid grep and sed for structured data."],
["Concepts","User vs system environment variables?","User variables apply to one account and system variables to everyone. Setting one in a running shell lasts only for that session unless saved with setx, a profile or the system settings."],
["Concepts","Process vs service (daemon)?","A process is any running program. A service or daemon is a long-running background process managed by the system, controlled with Get-Service, sc or systemctl."],
["Concepts","What is a pipe buffer and why does it matter?","Pipes pass data in small chunks, so long outputs can be processed as they arrive without loading everything into memory. A command that stops reading can block the one before it."],
];

/* ---------- helpers ---------- */
const sh$=a=>{for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const CATS=['PowerShell','CMD','Bash','Concepts'];

X.isFav=(c,sh)=>{if(!A)return false;return A.store.get('favs',[]).some(f=>f.c===c&&f.sh===sh)};
X.toggleFav=(c,sh)=>{const f=A.store.get('favs',[]),i=f.findIndex(x=>x.c===c&&x.sh===sh);if(i>=0){f.splice(i,1);A.toast('Removed from favorites')}else{f.unshift({c,sh});A.toast('Saved to favorites')}A.store.set('favs',f.slice(0,100));renderSaved();A.renderCompare()};
X.hist=(c,sh)=>{if(!A||!c||!c.trim())return;c=c.trim();let h=A.store.get('hist',[]).filter(x=>!(x.c===c&&x.sh===sh));h.unshift({c,sh});A.store.set('hist',h.slice(0,40));renderSaved()};

function runIn(sh,c){const{state,setShell,PG,$,reduce}=A;if(sh!==state.sh)setShell(sh,true);$('#playground').scrollIntoView({behavior:reduce?'auto':'smooth'});setTimeout(()=>PG.run(c,true),reduce?0:450)}

/* ---------- Saved card (favorites + recent) ---------- */
let savedTab='fav';
function renderSaved(){const{$,escH,esc,store,SHN}=A,box=$('#pgSaved');if(!box)return;
  const list=store.get(savedTab==='fav'?'favs':'hist',[]);
  $('#pgSaved .svtabs').innerHTML=['fav','hist'].map(t=>`<button data-tab="${t}" class="${t===savedTab?'on':''}">${t==='fav'?'★ Favorites':'Recent'}<span>${store.get(t==='fav'?'favs':'hist',[]).length}</span></button>`).join('');
  $('#pgSaved .svlist').innerHTML=list.length?list.slice(0,savedTab==='fav'?100:20).map(x=>`<div class="sv"><button class="svc" data-c="${esc(x.c)}" data-sh="${x.sh}" title="Run in ${esc(SHN[x.sh]||x.sh)}"><i style="--c:var(--${x.sh})"></i><code>${escH(x.c)}</code></button><button class="svs ${X.isFav(x.c,x.sh)?'on':''}" data-star="${esc(x.c)}" data-sh="${x.sh}" aria-label="Toggle favorite">★</button></div>`).join(''):`<p class="svnone">${savedTab==='fav'?'Tap ★ beside any command in Compare, or here, to keep it.':'Commands you run in the playground appear here.'}</p>`;
  const clr=$('#pgSaved .svclr');clr.hidden=!list.length;clr.textContent=savedTab==='fav'?'Clear favorites':'Clear history'}

/* ---------- Quiz ---------- */
const Q={sh:'ps',items:[],i:0,score:0,streak:0,best:0,answered:false,picked:-1};
function quizStart(){const{CMP,store}=A;const pool=CMP.filter(r=>r[Q.sh]);const uniq=[...new Set(pool.map(r=>r[Q.sh]))];
  Q.items=sh$(pool.slice()).slice(0,10).map(r=>{const wrong=sh$(uniq.filter(c=>c!==r[Q.sh])).slice(0,3);return{t:r.t,ans:r[Q.sh],opts:sh$([r[Q.sh],...wrong])}});
  Q.i=0;Q.score=0;Q.streak=0;Q.answered=false;Q.picked=-1;Q.best=store.get('quizBest:'+Q.sh,0);renderQuiz()}
function renderQuiz(){const{$,escH,esc,SHN,SHELLS,store}=A,box=$('#quizBox');
  $$q('#quizShells button').forEach(b=>b.classList.toggle('on',b.dataset.sh===Q.sh));
  if(!Q.items.length){box.innerHTML=`<div class="qintro"><h3>10 questions, ${escH(SHN[Q.sh])}</h3><p>Each question describes a task. Pick the ${escH(SHN[Q.sh])} command that does it. Your best score is saved on this device.</p><button class="btn pri" data-q="start">Start the quiz</button><p class="qbest">Best: ${store.get('quizBest:'+Q.sh,0)} / 10</p></div>`;return}
  if(Q.i>=Q.items.length){const best=Math.max(Q.best,Q.score);store.set('quizBest:'+Q.sh,best);const msg=Q.score>=9?'Excellent. You really know these.':Q.score>=7?'Good work. A little more practice.':Q.score>=4?'Getting there. Try the lessons, then retake.':'Keep going. The Learn section will help.';
    box.innerHTML=`<div class="qintro"><h3>${Q.score} / ${Q.items.length}</h3><p>${msg}</p><p class="qbest">Best for ${escH(SHN[Q.sh])}: ${best} / 10</p><button class="btn pri" data-q="start">Play again</button></div>`;return}
  const it=Q.items[Q.i];
  box.innerHTML=`<div class="qhead"><span>Question ${Q.i+1} of ${Q.items.length}</span><span>Score ${Q.score}${Q.streak>1?` · streak ${Q.streak}`:''}</span></div><div class="qbar"><i style="width:${Q.i/Q.items.length*100}%"></i></div>
  <h3 class="qq">${escH(it.t)}</h3><p class="qsub">Which ${escH(SHN[Q.sh])} command does this?</p>
  <div class="qopts">${it.opts.map((o,k)=>{let cl='';if(Q.answered){if(o===it.ans)cl='ok';else if(k===Q.picked)cl='bad'}return `<button class="qo ${cl}" data-k="${k}" ${Q.answered?'disabled':''}><code>${escH(o)}</code></button>`}).join('')}</div>
  ${Q.answered?`<div class="qfb"><b>${it.opts[Q.picked]===it.ans?'Correct.':'Not quite.'}</b> <code>${escH(it.ans)}</code><div class="qact"><button class="btn sm" data-q="try">Try it in the playground</button><button class="btn pri sm" data-q="next">${Q.i+1>=Q.items.length?'See result':'Next'}</button></div></div>`:''}`}
const $$q=s=>[...document.querySelectorAll(s)];

/* ---------- Interview ---------- */
let iqCat='All',iqQ='';
function renderInterview(){const{$,escH,store}=A,known=new Set(store.get('iqKnown',[]));
  const all=X.interview.map((r,i)=>({i,c:r[0],q:r[1],a:r[2]}));
  const list=all.filter(r=>(iqCat==='All'||r.c===iqCat)&&(!iqQ||(r.q+' '+r.a).toLowerCase().includes(iqQ)));
  $('#iqCount').textContent=`${list.length} of ${all.length} questions · ${known.size} marked known`;
  $('#iqCats').innerHTML=['All',...CATS].map(c=>`<button data-c="${c}" class="${c===iqCat?'on':''}">${c}</button>`).join('');
  $('#iqList').innerHTML=list.map(r=>`<details class="iq" id="iq${r.i}"><summary><span class="n">${r.i+1}</span><span class="t">${escH(r.q)}</span><em>${r.c}</em><b class="ck ${known.has(r.i)?'on':''}" aria-hidden="true">✓</b></summary><div class="ia"><p>${escH(r.a)}</p><button class="btn sm" data-known="${r.i}">${known.has(r.i)?'Mark as not known':'I know this'}</button></div></details>`).join('')||'<p class="svnone">No question matches.</p>'}

/* ---------- Global search ---------- */
let gsSh='';
function gsRender(){const{$,escH,esc,CMP,SHELLS,SHN,state,store}=A,q=$('#gsIn').value.trim().toLowerCase(),box=$('#gsOut');
  $('#gsShells').innerHTML=[['','All shells'],...SHELLS].map(([k,n])=>`<button data-sh="${k}" class="${k===gsSh?'on':''}">${n}</button>`).join('');
  if(!q){box.innerHTML='<p class="svnone">Type to search tasks, commands, interview questions and your saved commands. Shortcut: / or Ctrl+K.</p>';return}
  const shows=gsSh?[gsSh]:[state.sh];
  const tasks=CMP.map((r,i)=>({r,i})).filter(({r})=>(gsSh?r[gsSh]:true)&&[r.t,...SHELLS.map(s=>r[s[0]])].some(x=>String(x||'').toLowerCase().includes(q))).slice(0,25);
  const iq=X.interview.map((r,i)=>({i,c:r[0],q:r[1],a:r[2]})).filter(r=>(r.q+' '+r.a).toLowerCase().includes(q)).slice(0,12);
  const sv=[...store.get('favs',[]).map(x=>({...x,f:1})),...store.get('hist',[])].filter(x=>x.c.toLowerCase().includes(q)&&(!gsSh||x.sh===gsSh)).slice(0,8);
  let h='';
  if(tasks.length)h+=`<h4>Tasks (${tasks.length}${tasks.length===25?'+':''})</h4>`+tasks.map(({r,i})=>{const s=shows[0],c=r[s]||SHELLS.map(x=>r[x[0]]).find(Boolean)||'',cs=r[s]?s:(SHELLS.find(x=>r[x[0]])||[s])[0];return `<div class="gr"><div><b>${escH(r.t)}</b><code>${escH(c)}</code><small>${escH(SHN[cs])}</small></div><div class="gb"><button data-cp="${esc(c)}" aria-label="Copy">Copy</button><button data-gorun="${esc(c)}" data-sh="${cs}" aria-label="Run">Run</button><button data-cmp="${i}" aria-label="Show all shells">All shells</button></div></div>`}).join('');
  if(sv.length)h+=`<h4>Saved and recent</h4>`+sv.map(x=>`<div class="gr"><div><b>${x.f?'★ ':''}${escH(x.c)}</b><small>${escH(SHN[x.sh]||x.sh)}</small></div><div class="gb"><button data-gorun="${esc(x.c)}" data-sh="${x.sh}">Run</button></div></div>`).join('');
  if(iq.length)h+=`<h4>Interview questions (${iq.length})</h4>`+iq.map(r=>`<div class="gr"><div><b>${escH(r.q)}</b><small>${r.c}</small></div><div class="gb"><button data-iq="${r.i}">Open</button></div></div>`).join('');
  box.innerHTML=h||'<p class="svnone">Nothing found. Try a shorter word, like “copy” or “grep”.</p>'}
function gsOpen(){const{$}=A;$('#gs').hidden=false;$('#gsIn').value='';gsRender();setTimeout(()=>$('#gsIn').focus(),30)}
function gsClose(){A.$('#gs').hidden=true}
function goIq(i){const{$,reduce}=A;gsClose();iqCat='All';iqQ='';$('#iqSearch').value='';renderInterview();const d=$('#iq'+i);if(!d)return;d.open=true;setTimeout(()=>{d.scrollIntoView({behavior:reduce?'auto':'smooth',block:'center'});d.classList.add('spot');setTimeout(()=>d.classList.remove('spot'),2000)},60)}

/* ---------- init ---------- */
X.init=function(api){A=api;const{$,$$,SHELLS,state,store,toast}=A;
  const css=document.createElement('style');css.textContent=`
.xhead{display:flex;flex-wrap:wrap;gap:8px 16px;align-items:center}
.ib .kk{font:600 11px var(--mono)}
#quizBox{background:var(--panel);border:1px solid var(--line);border-radius:18px;padding:clamp(16px,3vw,32px);max-width:860px}
.qintro{text-align:center;padding:12px 0}.qintro h3{font-size:clamp(26px,4vw,38px);margin:0 0 8px}.qintro p{color:var(--mute);margin:0 0 18px}.qintro .qbest{margin:16px 0 0;font:13px var(--mono)}
.qhead{display:flex;justify-content:space-between;font:600 13px var(--mono);color:var(--mute)}.qbar{height:6px;background:var(--panel2);border-radius:6px;margin:8px 0 20px;overflow:hidden}.qbar i{display:block;height:100%;background:var(--sh);border-radius:6px;transition:width .3s}
.qq{font-size:clamp(22px,3.4vw,30px);margin:0}.qsub{color:var(--mute);margin:4px 0 16px}
.qopts{display:grid;gap:10px}.qo{text-align:left;border:1px solid var(--line);background:var(--bg);border-radius:12px;min-height:52px;padding:10px 14px;overflow:auto}
.qo code{font:14px var(--mono);white-space:pre-wrap;word-break:break-word}.qo:hover:not(:disabled){border-color:var(--sh)}.qo:disabled{cursor:default;color:var(--ink)}
.qo.ok{border-color:var(--bash);background:color-mix(in srgb,var(--bash) 16%,var(--panel))}.qo.bad{border-color:#e5484d;background:color-mix(in srgb,#e5484d 16%,var(--panel))}
.qfb{margin-top:16px;padding:14px;border-radius:12px;background:var(--panel2)}.qfb code{font:14px var(--mono);word-break:break-word}.qact{display:flex;gap:8px;flex-wrap:wrap;margin-top:12px}
#quizShells{margin-bottom:20px}
.itool{display:flex;flex-wrap:wrap;gap:12px;align-items:center;margin-bottom:16px}.itool .search{flex:1;min-width:220px}
#iqCount{color:var(--mute);font-size:14px;margin:0 0 12px}
.iq{background:var(--panel);border:1px solid var(--line);border-radius:14px;margin-bottom:8px;overflow:hidden}
.iq summary{display:flex;gap:12px;align-items:center;cursor:pointer;padding:12px 14px;min-height:52px;list-style:none}.iq summary::-webkit-details-marker{display:none}
.iq .n{font:600 13px var(--mono);color:var(--mute);min-width:28px}.iq .t{flex:1;font-weight:600}.iq em{font:12px var(--mono);color:var(--mute);font-style:normal;border:1px solid var(--line);border-radius:999px;padding:2px 10px}
.iq .ck{color:var(--line);font-size:18px}.iq .ck.on{color:var(--bash)}
.iq[open] summary{border-bottom:1px solid var(--line)}.ia{padding:14px 14px 16px 54px}.ia p{margin:0 0 12px}
.iq.spot{outline:3px solid var(--acc);outline-offset:2px}
#pgSaved .svtabs{display:flex;gap:6px;margin-bottom:10px}#pgSaved .svtabs button{flex:1;border:1px solid var(--line);background:var(--bg);border-radius:10px;min-height:40px;font-weight:600;font-size:14px}
#pgSaved .svtabs button.on{background:var(--panel2);border-color:var(--sh)}#pgSaved .svtabs span{color:var(--mute);margin-left:6px;font:12px var(--mono)}
#pgSaved .svlist{display:grid;gap:4px;max-height:260px;overflow:auto}.sv{display:flex;gap:4px}.svc{flex:1;display:flex;align-items:center;gap:8px;text-align:left;border:1px solid var(--line);background:var(--bg);border-radius:10px;min-height:42px;padding:0 10px;overflow:hidden}
.svc i{width:8px;height:8px;border-radius:50%;background:var(--c);flex:none}.svc code{font:13px var(--mono);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.svc:hover{border-color:var(--sh)}
.svs{width:42px;border:1px solid var(--line);background:var(--bg);border-radius:10px;color:var(--mute);font-size:18px}.svs.on{color:var(--py)}
.svnone{color:var(--mute);font-size:14px;margin:6px 0}.svclr{margin-top:10px;border:0;background:none;color:var(--mute);text-decoration:underline;min-height:36px;font-size:13px}
.fv{border:0;background:none;color:var(--mute);font-size:18px;width:36px;min-height:36px;flex:none}.fv.on{color:var(--py)}.fv:hover{color:var(--py)}
#gs .sheet{max-width:760px}#gs .search{width:100%;margin-bottom:12px}#gsShells{margin-bottom:12px}
#gsOut h4{margin:16px 0 8px;font:600 12px var(--mono);color:var(--mute);text-transform:uppercase;letter-spacing:.08em}
.gr{display:flex;gap:12px;align-items:center;justify-content:space-between;border:1px solid var(--line);border-radius:12px;padding:10px 12px;margin-bottom:6px;background:var(--bg)}
.gr b{display:block;font-size:15px}.gr code{display:block;font:13px var(--mono);color:var(--sh);word-break:break-word}.gr small{color:var(--mute)}
.gb{display:flex;gap:6px;flex:none;flex-wrap:wrap;justify-content:flex-end}.gb button{border:1px solid var(--line);background:var(--panel);border-radius:8px;min-height:36px;padding:0 10px;font-size:13px;font-weight:600}.gb button:hover{border-color:var(--sh)}
@media(max-width:640px){.gr{flex-direction:column;align-items:stretch}.gb{justify-content:flex-start}.iq em{display:none}.ia{padding-left:14px}}`;
  document.head.appendChild(css);

  /* sections */
  const cmpSec=$('#compare');
  cmpSec.insertAdjacentHTML('afterend',`
<section class="band alt" id="quiz"><div class="wrap">
  <div class="shead"><div><h2>Quiz yourself</h2><p>Ten questions from the Compare table. Pick the command that matches the task and see how many you get right.</p></div></div>
  <div class="seg" id="quizShells" role="tablist" aria-label="Quiz shell">${SHELLS.map(([k,n])=>`<button data-sh="${k}" role="tab"><span class="dot" style="--c:var(--${k})"></span>${n}</button>`).join('')}</div>
  <div id="quizBox" aria-live="polite"></div>
</div></section>
<section class="band" id="interview"><div class="wrap">
  <div class="shead"><div><h2>100 interview questions</h2><p>Short, clear answers for PowerShell, CMD, Bash and general shell concepts. Tap a question to open the answer, and tick the ones you know.</p></div></div>
  <div class="itool"><div class="seg" id="iqCats" role="tablist" aria-label="Category"></div><label class="search"><svg class="i"><use href="#i-search"/></svg><input id="iqSearch" type="search" placeholder="Filter questions…" aria-label="Filter interview questions"></label><button class="btn sm" id="iqRandom">Random question</button></div>
  <p id="iqCount"></p><div id="iqList"></div>
</div></section>`);

  /* nav + search button */
  $('#nav').insertAdjacentHTML('beforeend','<a href="#quiz">Quiz</a><a href="#interview">Interview</a>');
  $('.acts').insertAdjacentHTML('afterbegin','<button class="ib" id="gsBtn" aria-label="Search everything" title="Search (/)"><svg class="i"><use href="#i-search"/></svg></button>');
  document.body.insertAdjacentHTML('beforeend',`<div class="modal" id="gs" hidden><div class="sheet" role="dialog" aria-modal="true" aria-label="Search"><div class="mhead"><h2>Search</h2><button class="ib" id="gsClose" aria-label="Close"><svg class="i"><use href="#i-x"/></svg></button></div><label class="search"><svg class="i"><use href="#i-search"/></svg><input id="gsIn" type="search" placeholder="Search tasks, commands, questions…" autocomplete="off" aria-label="Search everything"></label><div class="seg" id="gsShells"></div><div id="gsOut"></div></div></div>`);
  $('#pgPipe').insertAdjacentHTML('afterend',`<div class="card" id="pgSaved"><h3><span style="color:var(--py)">★</span>Saved commands<small>tap to run</small></h3><div class="svtabs"></div><div class="svlist"></div><button class="svclr"></button></div>`);

  /* events: saved */
  $('#pgSaved').addEventListener('click',e=>{const t=e.target.closest('[data-tab]');if(t){savedTab=t.dataset.tab;renderSaved();return}
    const s=e.target.closest('[data-star]');if(s){X.toggleFav(s.dataset.star,s.dataset.sh);return}
    const c=e.target.closest('.svc');if(c){runIn(c.dataset.sh,c.dataset.c);return}
    if(e.target.closest('.svclr')){store.set(savedTab==='fav'?'favs':'hist',[]);renderSaved();A.renderCompare()}});
  /* quiz */
  $('#quizShells').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;Q.sh=b.dataset.sh;Q.items=[];renderQuiz()});
  $('#quizBox').addEventListener('click',e=>{const o=e.target.closest('.qo');if(o&&!Q.answered){Q.picked=+o.dataset.k;Q.answered=true;const ok=Q.items[Q.i].opts[Q.picked]===Q.items[Q.i].ans;if(ok){Q.score++;Q.streak++}else Q.streak=0;renderQuiz();return}
    const b=e.target.closest('[data-q]');if(!b)return;const a=b.dataset.q;
    if(a==='start')quizStart();else if(a==='next'){Q.i++;Q.answered=false;Q.picked=-1;renderQuiz()}else if(a==='try')runIn(Q.sh,Q.items[Q.i].ans)});
  Q.sh=state.sh;
  /* interview */
  $('#iqCats').addEventListener('click',e=>{const b=e.target.closest('button');if(b){iqCat=b.dataset.c;renderInterview()}});
  $('#iqSearch').addEventListener('input',e=>{iqQ=e.target.value.trim().toLowerCase();renderInterview()});
  $('#iqRandom').addEventListener('click',()=>{const pool=X.interview.map((r,i)=>i).filter(i=>iqCat==='All'||X.interview[i][0]===iqCat);goIq(pool[Math.floor(Math.random()*pool.length)])});
  $('#iqList').addEventListener('click',e=>{const k=e.target.closest('[data-known]');if(!k)return;const i=+k.dataset.known,s=new Set(store.get('iqKnown',[]));s.has(i)?s.delete(i):s.add(i);store.set('iqKnown',[...s]);const open=k.closest('details').id;renderInterview();const d=document.getElementById(open);if(d)d.open=true});
  /* search */
  $('#gsBtn').addEventListener('click',gsOpen);$('#gsClose').addEventListener('click',gsClose);
  $('#gs').addEventListener('click',e=>{if(e.target.id==='gs'){gsClose();return}
    const sb=e.target.closest('#gsShells button');if(sb){gsSh=sb.dataset.sh;gsRender();return}
    const cp=e.target.closest('[data-cp]');if(cp){A.copy(cp.dataset.cp);return}
    const r=e.target.closest('[data-gorun]');if(r){gsClose();runIn(r.dataset.sh,r.dataset.gorun);return}
    const c=e.target.closest('[data-cmp]');if(c){gsClose();A.setCmp(+c.dataset.cmp);$('#compare').scrollIntoView({behavior:A.reduce?'auto':'smooth'});return}
    const q=e.target.closest('[data-iq]');if(q)goIq(+q.dataset.iq)});
  $('#gsIn').addEventListener('input',gsRender);
  document.addEventListener('keydown',e=>{
    if(e.key==='Escape'&&!$('#gs').hidden){gsClose();return}
    const tag=document.activeElement&&document.activeElement.tagName;
    if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();gsOpen();return}
    if(e.key==='/'&&!/INPUT|TEXTAREA|SELECT/.test(tag)&&!e.ctrlKey&&!e.metaKey&&!e.altKey&&$('#help').hidden){e.preventDefault();gsOpen()}});
  /* help guide */
  if(A.HELP)A.HELP.push(['Practice and search',[['#gsBtn','i-search','Search everything','Search tasks, commands, interview questions and saved commands. Shortcut: / or Ctrl+K.'],['#pgSaved','★','Saved commands','Favorites and recent playground commands. Tap one to run it; tap ★ to keep or remove it.'],['#quiz','i-book','Quiz','Ten questions: pick the right command for each task in the shell you choose.'],['#interview','i-chip','100 interview questions','Open a question to read the answer, filter by category and tick the ones you know.']]]);
  renderSaved();renderInterview();renderQuiz()};
})();
