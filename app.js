/* ============================================================================
   Linux Terminal Command Coach — Simulated VFS, Shell Parser & Coach Engine
   100% deterministic in-browser sandbox (zero real OS execution).
   ============================================================================ */

(() => {
  'use strict';

  const STORAGE_KEY = 'linux_coach_progress_v1';
  const HOME_PATH = '/home/student';
  const INITIAL_CWD = '/home/student/workspace';

  // --------------------------------------------------------------------------
  // 1. Virtual In-Memory Filesystem Seed
  // --------------------------------------------------------------------------
  function createInitialVFS() {
    return {
      type: 'dir',
      mode: '0755',
      owner: 'root',
      group: 'root',
      mtime: 'Dec 10 09:00',
      children: {
        home: {
          type: 'dir',
          mode: '0755',
          owner: 'root',
          group: 'root',
          mtime: 'Dec 10 09:00',
          children: {
            student: {
              type: 'dir',
              mode: '0755',
              owner: 'student',
              group: 'student',
              mtime: 'Dec 18 08:00',
              children: {
                workspace: {
                  type: 'dir',
                  mode: '0755',
                  owner: 'student',
                  group: 'student',
                  mtime: 'Dec 18 08:15',
                  children: {
                    '.env': {
                      type: 'file',
                      mode: '0600',
                      owner: 'student',
                      group: 'student',
                      mtime: 'Dec 18 08:05',
                      content:
                        'NODE_ENV=production\nPORT=8080\nDB_HOST=127.0.0.1\nLOG_LEVEL=info\nAPI_KEY=demo_sandbox_token_94f1\n'
                    },
                    '.gitignore': {
                      type: 'file',
                      mode: '0644',
                      owner: 'student',
                      group: 'student',
                      mtime: 'Dec 16 14:20',
                      content: 'node_modules/\n.env\n*.tmp\n'
                    },
                    '.hidden_notes': {
                      type: 'file',
                      mode: '0644',
                      owner: 'student',
                      group: 'student',
                      mtime: 'Dec 17 19:10',
                      content:
                        'Ops checklist:\n- Rotate access.log weekly\n- Verify scripts/deploy.sh has +x before release\n- Never commit .env to git\n'
                    },
                    '.git': {
                      type: 'dir',
                      mode: '0755',
                      owner: 'student',
                      group: 'student',
                      mtime: 'Dec 18 08:10',
                      children: {
                        HEAD: {
                          type: 'file',
                          mode: '0644',
                          owner: 'student',
                          group: 'student',
                          mtime: 'Dec 18 08:10',
                          content: 'ref: refs/heads/main\n'
                        },
                        config: {
                          type: 'file',
                          mode: '0644',
                          owner: 'student',
                          group: 'student',
                          mtime: 'Dec 15 11:00',
                          content: '[core]\n\trepositoryformatversion = 0\n[branch "main"]\n\tremote = origin\n'
                        }
                      }
                    },
                    'README.md': {
                      type: 'file',
                      mode: '0644',
                      owner: 'student',
                      group: 'student',
                      mtime: 'Dec 18 08:00',
                      content:
                        '# Coach Workspace\nWelcome to your simulated Linux workspace.\nExplore logs/, config/, src/, scripts/, and data/ safely.\n'
                    },
                    logs: {
                      type: 'dir',
                      mode: '0755',
                      owner: 'student',
                      group: 'student',
                      mtime: 'Dec 18 08:12',
                      children: {
                        'access.log': {
                          type: 'file',
                          mode: '0644',
                          owner: 'student',
                          group: 'student',
                          mtime: 'Dec 18 08:12',
                          content: [
                            '192.168.1.10 - [2026-12-18T08:01:02Z] GET /api/health 200 INFO ok',
                            '10.0.0.42 - [2026-12-18T08:01:15Z] POST /api/login 401 ERROR invalid_credentials',
                            '192.168.1.10 - [2026-12-18T08:02:01Z] GET /api/users 200 INFO fetched_12',
                            '172.16.0.5 - [2026-12-18T08:02:44Z] GET /api/orders 500 ERROR db_timeout',
                            '10.0.0.42 - [2026-12-18T08:03:11Z] GET /favicon.ico 404 WARN not_found',
                            '192.168.1.25 - [2026-12-18T08:04:05Z] POST /api/checkout 502 ERROR upstream_down',
                            '192.168.1.10 - [2026-12-18T08:04:39Z] GET /api/metrics 200 INFO ok',
                            '172.16.0.5 - [2026-12-18T08:05:12Z] PUT /api/profile 429 WARN rate_limited',
                            '10.0.0.99 - [2026-12-18T08:06:00Z] GET /api/orders 500 ERROR null_pointer',
                            '192.168.1.25 - [2026-12-18T08:06:45Z] GET /api/health 200 INFO ok'
                          ].join('\n') + '\n'
                        },
                        'error.log': {
                          type: 'file',
                          mode: '0644',
                          owner: 'student',
                          group: 'student',
                          mtime: 'Dec 18 08:11',
                          content: [
                            '2026-12-18 08:01:15 [WARN] Slow query detected on users table (412ms)',
                            '2026-12-18 08:02:44 [ERROR] Upstream Timeout waiting for postgres:5432',
                            '2026-12-18 08:03:50 [ERROR] Connection refused by redis://127.0.0.1:6379',
                            '2026-12-18 08:04:05 [ERROR] Request timeout after 3000ms on /api/checkout',
                            '2026-12-18 08:05:18 [INFO] Worker #2 restarted cleanly',
                            '2026-12-18 08:06:00 [ERROR] Unhandled promise rejection in ordersController',
                            '2026-12-18 08:06:30 [WARN] Socket timeout during health probe'
                          ].join('\n') + '\n'
                        },
                        'auth.log': {
                          type: 'file',
                          mode: '0640',
                          owner: 'student',
                          group: 'student',
                          mtime: 'Dec 18 07:55',
                          content: [
                            'Dec 18 07:45:01 coach sshd[401]: Accepted publickey for student from 10.0.0.5',
                            'Dec 18 07:49:12 coach sshd[409]: Failed password for invalid user admin from 203.0.113.8',
                            'Dec 18 07:51:04 coach sudo: student : TTY=pts/0 ; COMMAND=/usr/bin/systemctl status nginx'
                          ].join('\n') + '\n'
                        }
                      }
                    },
                    config: {
                      type: 'dir',
                      mode: '0755',
                      owner: 'student',
                      group: 'student',
                      mtime: 'Dec 17 16:40',
                      children: {
                        'app.conf': {
                          type: 'file',
                          mode: '0644',
                          owner: 'student',
                          group: 'student',
                          mtime: 'Dec 17 16:40',
                          content: 'port=8080\nworkers=4\ntimeout_ms=3000\nlog_dir=./logs\n'
                        },
                        'nginx.conf': {
                          type: 'file',
                          mode: '0644',
                          owner: 'student',
                          group: 'student',
                          mtime: 'Dec 17 16:35',
                          content:
                            'server {\n  listen 80;\n  server_name coach.local;\n  location / {\n    proxy_pass http://127.0.0.1:8080;\n  }\n}\n'
                        }
                      }
                    },
                    src: {
                      type: 'dir',
                      mode: '0755',
                      owner: 'student',
                      group: 'student',
                      mtime: 'Dec 18 07:30',
                      children: {
                        'app.js': {
                          type: 'file',
                          mode: '0644',
                          owner: 'student',
                          group: 'student',
                          mtime: 'Dec 18 07:30',
                          content:
                            'const express = require("express");\n// TODO: add rate limiting middleware\nfunction start() {\n  // TODO: validate environment variables\n  console.log("Server listening on 8080");\n}\n'
                        },
                        'utils.js': {
                          type: 'file',
                          mode: '0644',
                          owner: 'student',
                          group: 'student',
                          mtime: 'Dec 17 21:00',
                          content:
                            'function formatDate(d) {\n  // TODO: support UTC ISO strings\n  return d.toISOString();\n}\nmodule.exports = { formatDate };\n'
                        }
                      }
                    },
                    scripts: {
                      type: 'dir',
                      mode: '0755',
                      owner: 'student',
                      group: 'student',
                      mtime: 'Dec 18 07:10',
                      children: {
                        'deploy.sh': {
                          type: 'file',
                          mode: '0644',
                          owner: 'student',
                          group: 'student',
                          mtime: 'Dec 18 07:10',
                          content: '#!/usr/bin/env bash\nset -euo pipefail\necho "Deploying coach service..."\n'
                        },
                        'backup.sh': {
                          type: 'file',
                          mode: '0755',
                          owner: 'student',
                          group: 'student',
                          mtime: 'Dec 16 10:00',
                          content: '#!/usr/bin/env bash\ncp -r ../config ./config_backup\n'
                        }
                      }
                    },
                    data: {
                      type: 'dir',
                      mode: '0755',
                      owner: 'student',
                      group: 'student',
                      mtime: 'Dec 15 14:00',
                      children: {
                        'users.csv': {
                          type: 'file',
                          mode: '0644',
                          owner: 'student',
                          group: 'student',
                          mtime: 'Dec 15 14:00',
                          content: 'id,name,role\n1,alice,admin\n2,bob,developer\n3,carol,devops\n4,dave,analyst\n'
                        }
                      }
                    }
                  }
                }
              }
            }
          }
        },
        etc: {
          type: 'dir',
          mode: '0755',
          owner: 'root',
          group: 'root',
          mtime: 'Dec 01 00:00',
          children: {
            hosts: {
              type: 'file',
              mode: '0644',
              owner: 'root',
              group: 'root',
              mtime: 'Dec 01 00:00',
              content: '127.0.0.1 localhost\n::1 localhost\n127.0.1.1 coach.local\n'
            }
          }
        }
      }
    };
  }

  const MOCK_PROCESSES = [
    { user: 'root', pid: 1, cpu: '0.0', mem: '0.4', stat: 'Ss', time: '0:02', cmd: '/sbin/init' },
    { user: 'www-data', pid: 412, cpu: '0.3', mem: '1.2', stat: 'S', time: '0:14', cmd: 'nginx: worker process' },
    { user: 'postgres', pid: 508, cpu: '0.7', mem: '3.8', stat: 'Ss', time: '0:41', cmd: 'postgres: writer process' },
    { user: 'student', pid: 589, cpu: '1.4', mem: '2.6', stat: 'Sl', time: '1:05', cmd: 'node src/app.js --port 8080' },
    { user: 'student', pid: 602, cpu: '0.1', mem: '0.5', stat: 'Ss', time: '0:01', cmd: '/bin/bash' }
  ];

  // --------------------------------------------------------------------------
  // 2. Command & Flag Documentation Knowledge Base
  // --------------------------------------------------------------------------
  const CMD_DOCS = {
    ls: {
      summary: 'List directory contents and file metadata.',
      syntax: 'ls [OPTIONS] [PATH]',
      flags: {
        '-l': 'Long listing format (permissions, owner, size, modified date).',
        '-a': 'Include hidden dotfiles (entries starting with .).',
        '-h': 'Human-readable file sizes (e.g. 1.2K, 4M) when paired with -l.',
        '-R': 'Recursively list subdirectories.',
        '-t': 'Sort by modification time, newest first.'
      },
      edgeCases: [
        'Without -a, dotfiles like .env and .gitignore stay invisible.',
        'Combined short flags like -la are identical to -l -a.'
      ]
    },
    cd: {
      summary: 'Change the current working directory.',
      syntax: 'cd [DIRECTORY]',
      flags: {
        '..': 'Move up one parent directory.',
        '~': 'Jump to your home directory (/home/student).',
        '-': 'Switch back to the previous working directory.'
      },
      edgeCases: [
        'Running cd with no arguments returns to $HOME.',
        'Wrap paths containing spaces in quotes.'
      ]
    },
    pwd: {
      summary: 'Print the full absolute path of the current working directory.',
      syntax: 'pwd',
      flags: {},
      edgeCases: ['Always useful before running destructive commands like rm or mv.']
    },
    cat: {
      summary: 'Concatenate and display file contents.',
      syntax: 'cat [OPTIONS] FILE...',
      flags: {
        '-n': 'Number all output lines starting from 1.'
      },
      edgeCases: [
        'Avoid cat on huge multi-GB logs; prefer head, tail, or grep instead.',
        'Unnecessary "cat file | grep ..." can usually be shortened to "grep pattern file".'
      ]
    },
    head: {
      summary: 'Output the first lines of a file (default 10).',
      syntax: 'head [-n COUNT] FILE',
      flags: {
        '-n': 'Specify the exact number of lines to show from the top.'
      },
      edgeCases: ['Shortcuts like head -5 file also work in most shells, though -n 5 is POSIX standard.']
    },
    tail: {
      summary: 'Output the last lines of a file (default 10).',
      syntax: 'tail [-n COUNT] FILE',
      flags: {
        '-n': 'Specify how many lines from the end to display.',
        '-f': 'Follow file updates in real time (simulated snapshot here).'
      },
      edgeCases: ['Pair tail -n 50 with grep for quick incident triage on recent logs.']
    },
    grep: {
      summary: 'Search files or piped input for lines matching a pattern.',
      syntax: 'grep [OPTIONS] PATTERN [FILE...]',
      flags: {
        '-i': 'Ignore case distinctions during matching.',
        '-n': 'Prefix each matching line with its 1-based line number.',
        '-c': 'Print only a count of matching lines instead of the lines themselves.',
        '-v': 'Invert match: select non-matching lines.',
        '-r': 'Search directories recursively.',
        '-E': 'Interpret PATTERN as an extended regular expression.'
      },
      edgeCases: [
        'Always quote patterns with spaces or regex symbols, e.g. grep "db timeout" error.log.',
        'grep -c counts matching lines directly without needing | wc -l.'
      ]
    },
    find: {
      summary: 'Search a directory hierarchy for files matching criteria.',
      syntax: 'find START_PATH [EXPRESSION]',
      flags: {
        '-name': 'Match filename against a shell wildcard pattern (e.g. "*.log").',
        '-iname': 'Case-insensitive filename match.',
        '-type': 'Filter by entry type: f (regular file) or d (directory).',
        '-maxdepth': 'Limit directory traversal depth.'
      },
      edgeCases: [
        'Always quote -name "*.log" so the shell does not expand * before find sees it.'
      ]
    },
    wc: {
      summary: 'Count lines, words, and bytes in files or piped input.',
      syntax: 'wc [OPTIONS] [FILE...]',
      flags: {
        '-l': 'Print only the newline/line count.',
        '-w': 'Print only the word count.',
        '-c': 'Print only the byte count.'
      },
      edgeCases: ['Very commonly paired at the end of a pipe: grep ERROR access.log | wc -l.']
    },
    sort: {
      summary: 'Sort lines of text files or piped streams.',
      syntax: 'sort [OPTIONS] [FILE]',
      flags: {
        '-r': 'Reverse the sort order (descending).',
        '-n': 'Compare according to numeric value instead of text.',
        '-u': 'Output only unique lines (deduplicate).'
      },
      edgeCases: ['Without -u, pipe sort into uniq to remove adjacent duplicates.']
    },
    uniq: {
      summary: 'Filter adjacent matching lines from sorted input.',
      syntax: 'uniq [OPTIONS]',
      flags: {
        '-c': 'Prefix each unique line with its occurrence count.'
      },
      edgeCases: ['uniq ONLY removes adjacent duplicates—almost always run sort before uniq!']
    },
    cut: {
      summary: 'Extract specific fields or columns from each line.',
      syntax: 'cut -d DELIM -f FIELDS [FILE]',
      flags: {
        '-d': 'Use DELIM instead of TAB as the field delimiter (e.g. -d " " or -d ",").',
        '-f': 'Select specific 1-based fields/columns (e.g. -f 1 or -f 1,3).'
      },
      edgeCases: ['Quote space delimiters like -d " " so the shell preserves the space character.']
    },
    mkdir: {
      summary: 'Create one or more new directories.',
      syntax: 'mkdir [OPTIONS] DIRECTORY...',
      flags: {
        '-p': 'Create parent directories as needed; do not error if directory already exists.'
      },
      edgeCases: ['Using mkdir -p in automation scripts makes directory creation idempotent.']
    },
    touch: {
      summary: 'Create an empty file or update its modification timestamp.',
      syntax: 'touch FILE...',
      flags: {},
      edgeCases: ['Does not overwrite existing file contents—safe for ensuring a file exists.']
    },
    rm: {
      summary: 'Remove (delete) files or directories permanently.',
      syntax: 'rm [OPTIONS] TARGET...',
      flags: {
        '-r': 'Remove directories and their contents recursively.',
        '-f': 'Force removal without prompting; ignore nonexistent files.',
        '-i': 'Prompt before every removal (safer interactive mode).'
      },
      edgeCases: [
        'CLI rm bypasses any Trash/Recycle Bin—deleted files are immediately unlinked.',
        'Never run rm -rf with unquoted variables like rm -rf "$DIR/" if $DIR could be empty!'
      ],
      saferAlternative: 'Run ls on the target path first, or use rm -ri for interactive confirmation.'
    },
    cp: {
      summary: 'Copy files or directories to a destination.',
      syntax: 'cp [OPTIONS] SOURCE DEST',
      flags: {
        '-r': 'Copy directories recursively.',
        '-i': 'Prompt before overwriting an existing destination file.'
      },
      edgeCases: ['Always make a .bak copy of config files before editing them in production.']
    },
    mv: {
      summary: 'Move or rename files and directories.',
      syntax: 'mv [OPTIONS] SOURCE DEST',
      flags: {
        '-i': 'Prompt before overwriting an existing target.',
        '-n': 'Do not overwrite an existing file.'
      },
      edgeCases: ['By default, mv silently overwrites an existing destination file with the same name.']
    },
    chmod: {
      summary: 'Change file or directory permission bits.',
      syntax: 'chmod [OPTIONS] MODE FILE...',
      flags: {
        '+x': 'Add execute permission so a script can be run directly.',
        '755': 'Owner: rwx (7), Group: r-x (5), Others: r-x (5) — standard for scripts/dirs.',
        '644': 'Owner: rw- (6), Group: r-- (4), Others: r-- (4) — standard for text/config files.',
        '600': 'Owner: rw- (6), Group/Others: none — ideal for secrets like .env or SSH keys.',
        '-R': 'Apply permissions recursively across directories (use carefully).'
      },
      edgeCases: [
        'Avoid chmod 777—it lets every local user modify or execute the file.',
        'Removing x bit from a directory blocks users from entering or listing it.'
      ],
      saferAlternative: 'Use least-privilege modes such as chmod 755 (executables), 644 (configs), or 600 (secrets).'
    },
    ps: {
      summary: 'Report a snapshot of currently running processes.',
      syntax: 'ps [OPTIONS]',
      flags: {
        'aux': 'Show processes for all users (a), with user/owner format (u), including background daemons (x).',
        '-ef': 'Full-format listing of all processes.'
      },
      edgeCases: ['Combine with | grep <service> to check if a daemon like node or nginx is running.']
    },
    du: {
      summary: 'Estimate file and directory disk space usage.',
      syntax: 'du [OPTIONS] [PATH]',
      flags: {
        '-s': 'Display only a single total summary for each argument.',
        '-h': 'Print sizes in human-readable format (K, M, G).'
      },
      edgeCases: ['du -sh * is a fast way to spot which folder is filling up a disk.']
    },
    df: {
      summary: 'Report filesystem disk space usage across mounted partitions.',
      syntax: 'df [OPTIONS]',
      flags: {
        '-h': 'Human-readable sizes (GB/MB).'
      },
      edgeCases: ['Useful alongside du when diagnosing "No space left on device" alerts.']
    },
    git: {
      summary: 'Distributed version control tool (simulated status/log/branch).',
      syntax: 'git <subcommand>',
      flags: {
        'status': 'Show working tree branch and modified/untracked files.',
        'log': 'Display commit history.',
        'branch': 'List local branches.'
      },
      edgeCases: ['Check git status before committing so secrets like .env are never staged.']
    },
    echo: {
      summary: 'Display a line of text or write text via redirection.',
      syntax: 'echo TEXT',
      flags: {},
      edgeCases: ['Use >> to append to a file rather than > which overwrites the entire file.']
    }
  };

  // --------------------------------------------------------------------------
  // 3. Learning Tasks Curriculum (Beginner / Intermediate / DevOps)
  // --------------------------------------------------------------------------
  const TASKS = [
    // BEGINNER
    {
      id: 'beg-1',
      difficulty: 'Beginner',
      xp: 20,
      title: 'Reveal Hidden Files & Permissions',
      prompt: 'List all files in the current workspace, including hidden dotfiles (like .env), using detailed long format.',
      context: 'Config secrets and git metadata often start with a dot (.) and are hidden from plain ls.',
      hints: [
        'Use the ls command with flags for "long" (-l) and "all" (-a).',
        'Try combining both flags together: ls -la'
      ],
      solution: 'ls -la',
      validate(ctx) {
        const { normCmd, result } = ctx;
        const ranLs = /\bls\b/.test(normCmd);
        const hasA = /-[a-zA-Z]*a/.test(normCmd) || /--all\b/.test(normCmd);
        const hasL = /-[a-zA-Z]*l/.test(normCmd);
        const passed = ranLs && hasA && hasL && !result.error;
        return {
          passed,
          matchedIntent: 'List all directory entries including dotfiles in long format',
          explanation: passed
            ? 'Great! -a reveals hidden entries (.env, .gitignore, .git) while -l displays permissions, owner, size, and timestamps.'
            : ranLs
            ? 'You ran ls, but make sure to include BOTH -l (long permissions) and -a (hidden dotfiles).'
            : 'Use the ls command with -l and -a flags.',
          saferAlternative: null
        };
      }
    },
    {
      id: 'beg-2',
      difficulty: 'Beginner',
      xp: 20,
      title: 'Inspect Hidden Environment Config',
      prompt: 'Display the contents of the hidden .env file in the workspace.',
      context: 'Inspecting environment files helps verify runtime ports and modes without opening an editor.',
      hints: [
        'Use cat followed by the hidden filename.',
        'Remember dotfiles require the leading dot: cat .env'
      ],
      solution: 'cat .env',
      validate(ctx) {
        const { normCmd, result } = ctx;
        const readEnv = /\b(cat|head|tail|less|more)\b/.test(normCmd) && /\.env\b/.test(normCmd);
        const passed = readEnv && !result.error && result.stdout.includes('NODE_ENV=');
        return {
          passed,
          matchedIntent: 'Read contents of .env file',
          explanation: passed
            ? 'Nice! cat .env prints the environment variables safely in read-only mode.'
            : 'Target the .env file using a file-viewing command like cat .env.',
          saferAlternative: 'In production, avoid pasting .env output into shared logs or chat.'
        };
      }
    },
    {
      id: 'beg-3',
      difficulty: 'Beginner',
      xp: 25,
      title: 'Create a Folder and Empty File',
      prompt: 'Create a directory named notes and create an empty file todo.txt inside it.',
      context: 'You can chain commands with && (mkdir notes && touch notes/todo.txt) or run them one after another.',
      hints: [
        'First create the directory with mkdir notes.',
        'Then create the file with touch notes/todo.txt (or chain with &&).'
      ],
      solution: 'mkdir notes && touch notes/todo.txt',
      validate(ctx) {
        const dirNode = resolveNode(ctx.vfs, '/home/student/workspace/notes');
        const fileNode = resolveNode(ctx.vfs, '/home/student/workspace/notes/todo.txt');
        const passed = !!(dirNode && dirNode.type === 'dir' && fileNode && fileNode.type === 'file');
        return {
          passed,
          matchedIntent: 'Create ~/workspace/notes directory and ~/workspace/notes/todo.txt file',
          explanation: passed
            ? 'Verified in the virtual filesystem: notes/ directory and notes/todo.txt both exist!'
            : dirNode && dirNode.type === 'dir'
            ? 'Directory notes/ exists! Now create todo.txt inside it using touch notes/todo.txt.'
            : 'Create the notes directory first (mkdir notes), then touch notes/todo.txt.',
          saferAlternative: null
        };
      }
    },
    {
      id: 'beg-4',
      difficulty: 'Beginner',
      xp: 20,
      title: 'Preview Top Lines of Access Log',
      prompt: 'Display only the first 5 lines of logs/access.log.',
      context: 'Peeking at the top of a large log file avoids flooding your terminal.',
      hints: [
        'The head command shows the beginning of a file.',
        'Pass -n 5 to limit output to 5 lines: head -n 5 logs/access.log'
      ],
      solution: 'head -n 5 logs/access.log',
      validate(ctx) {
        const { normCmd, result } = ctx;
        const usedHead = /\bhead\b/.test(normCmd);
        const lineCount = result.stdout.trim() ? result.stdout.trim().split('\n').length : 0;
        const passed = usedHead && !result.error && lineCount === 5 && result.stdout.includes('192.168.1.10');
        return {
          passed,
          matchedIntent: 'Print first 5 lines of logs/access.log',
          explanation: passed
            ? 'Exact match! head -n 5 reads just the top 5 lines without loading the entire file onto screen.'
            : 'Use head -n 5 logs/access.log to inspect the first 5 lines.',
          saferAlternative: null
        };
      }
    },
    {
      id: 'beg-5',
      difficulty: 'Beginner',
      xp: 20,
      title: 'Check Latest Error Entries',
      prompt: 'Display the last 3 lines of logs/error.log.',
      context: 'Log files append newest events at the bottom, making tail essential during debugging.',
      hints: [
        'The tail command reads from the end of a file.',
        'Use -n 3: tail -n 3 logs/error.log'
      ],
      solution: 'tail -n 3 logs/error.log',
      validate(ctx) {
        const { normCmd, result } = ctx;
        const usedTail = /\btail\b/.test(normCmd);
        const lineCount = result.stdout.trim() ? result.stdout.trim().split('\n').length : 0;
        const passed = usedTail && !result.error && lineCount === 3 && result.stdout.includes('Socket timeout');
        return {
          passed,
          matchedIntent: 'Print last 3 lines of logs/error.log',
          explanation: passed
            ? 'Spot on! tail -n 3 jumps straight to the most recent 3 log entries.'
            : 'Use tail -n 3 logs/error.log to view the final 3 lines.',
          saferAlternative: null
        };
      }
    },

    // INTERMEDIATE
    {
      id: 'int-1',
      difficulty: 'Intermediate',
      xp: 35,
      title: 'Count ERROR Lines in Access Log',
      prompt: 'Find all lines containing ERROR in logs/access.log and count how many there are.',
      context: 'You can pipe grep into wc -l, or use grep -c directly—both valid idioms are accepted.',
      hints: [
        'Search with grep ERROR logs/access.log and pipe (|) into wc -l.',
        'Alternative: grep -c ERROR logs/access.log'
      ],
      solution: 'grep ERROR logs/access.log | wc -l',
      validate(ctx) {
        const { normCmd, result } = ctx;
        const out = result.stdout.trim();
        const usedFilter = /\bgrep\b/.test(normCmd) && /ERROR/.test(normCmd);
        const targetedLog = /access\.log/.test(normCmd) || ctx.cwd.endsWith('/logs');
        const passed = usedFilter && targetedLog && !result.error && out === '4';
        return {
          passed,
          matchedIntent: 'Filter ERROR lines in logs/access.log and output count (4)',
          explanation: passed
            ? 'Awesome! There are 4 ERROR lines. Both "grep ERROR logs/access.log | wc -l" and "grep -c ERROR logs/access.log" achieve this cleanly.'
            : 'Filter for ERROR in logs/access.log and count the matching lines (expected output: 4).',
          saferAlternative: null
        };
      }
    },
    {
      id: 'int-2',
      difficulty: 'Intermediate',
      xp: 30,
      title: 'Case-Insensitive Search with Line Numbers',
      prompt: 'Search for "timeout" (case-insensitive) in logs/error.log and include line numbers.',
      context: 'Log messages vary between "Timeout" and "timeout", so case-insensitive matching prevents missed alerts.',
      hints: [
        'grep -i ignores case, and grep -n prints line numbers.',
        'Combine them: grep -in timeout logs/error.log'
      ],
      solution: 'grep -in timeout logs/error.log',
      validate(ctx) {
        const { normCmd, result } = ctx;
        const hasGrep = /\bgrep\b/.test(normCmd);
        const hasI = /-[a-zA-Z]*i/.test(normCmd);
        const hasN = /-[a-zA-Z]*n/.test(normCmd);
        const passed = hasGrep && hasI && hasN && !result.error && result.stdout.includes('2:') && result.stdout.includes('7:');
        return {
          passed,
          matchedIntent: 'Case-insensitive grep with line numbers for "timeout" in logs/error.log',
          explanation: passed
            ? 'Well done! -in finds both "Timeout" (line 2) and "timeout" (lines 4 and 7) with exact line numbers.'
            : 'Combine grep with -i (case-insensitive) and -n (line numbers) targeting timeout in logs/error.log.',
          saferAlternative: null
        };
      }
    },
    {
      id: 'int-3',
      difficulty: 'Intermediate',
      xp: 35,
      title: 'Find All Log Files Recursively',
      prompt: 'Locate every file ending in .log anywhere inside the current workspace.',
      context: 'find walks nested folders recursively and matches names using wildcard patterns.',
      hints: [
        'Start from current directory (.) and use -name "*.log".',
        'Full command: find . -name "*.log"'
      ],
      solution: 'find . -name "*.log"',
      validate(ctx) {
        const { normCmd, result } = ctx;
        const usedFind = /\bfind\b/.test(normCmd);
        const passed =
          usedFind &&
          !result.error &&
          result.stdout.includes('access.log') &&
          result.stdout.includes('error.log') &&
          result.stdout.includes('auth.log');
        return {
          passed,
          matchedIntent: 'Recursively find all *.log files',
          explanation: passed
            ? 'Great! Quoting "*.log" ensures find performs the wildcard match across every subdirectory.'
            : 'Use find . -name "*.log" to locate all .log files recursively.',
          saferAlternative: null
        };
      }
    },
    {
      id: 'int-4',
      difficulty: 'Intermediate',
      xp: 35,
      title: 'Make Deployment Script Executable',
      prompt: 'Grant execute permission (+x) to scripts/deploy.sh.',
      context: 'Newly created shell scripts start as 0644 (non-executable) and need +x or 755 before running.',
      hints: [
        'Use chmod to update file permissions.',
        'Run: chmod +x scripts/deploy.sh (or chmod 755 scripts/deploy.sh)'
      ],
      solution: 'chmod +x scripts/deploy.sh',
      validate(ctx) {
        const node = resolveNode(ctx.vfs, '/home/student/workspace/scripts/deploy.sh');
        const modeNum = node ? parseInt(node.mode, 8) : 0;
        const isExec = (modeNum & 0o111) !== 0;
        const not777 = node && node.mode !== '0777';
        const passed = !!(node && isExec && not777);
        return {
          passed,
          matchedIntent: 'Set execute permission bit on scripts/deploy.sh safely',
          explanation: passed
            ? `Verified! scripts/deploy.sh now has mode ${node.mode}, allowing execution without overly broad 777 permissions.`
            : 'Use chmod +x scripts/deploy.sh (or chmod 755 scripts/deploy.sh) to make it executable.',
          saferAlternative: 'Prefer chmod +x or 755 instead of 777 so untrusted users cannot modify the script.'
        };
      }
    },
    {
      id: 'int-5',
      difficulty: 'Intermediate',
      xp: 40,
      title: 'Extract Unique Client IPs',
      prompt: 'Extract the client IP column (field 1, space-separated) from logs/access.log, sort them, and remove duplicates.',
      context: 'Unix pipelines excel at slicing structured logs: cut -> sort -> uniq (or sort -u).',
      hints: [
        'Use cut -d " " -f 1 logs/access.log to extract the first field.',
        'Pipe into sort -u (or sort | uniq) to deduplicate.'
      ],
      solution: 'cut -d " " -f 1 logs/access.log | sort -u',
      validate(ctx) {
        const { normCmd, result } = ctx;
        const lines = result.stdout.trim() ? result.stdout.trim().split('\n') : [];
        const hasPipeline = /\b(cut|awk)\b/.test(normCmd) && /\bsort\b/.test(normCmd);
        const passed =
          hasPipeline &&
          !result.error &&
          lines.length === 4 &&
          lines.includes('10.0.0.42') &&
          lines.includes('192.168.1.10');
        return {
          passed,
          matchedIntent: 'Extract field 1 IPs, sort, and deduplicate',
          explanation: passed
            ? 'Clean pipeline! Slicing with cut and deduplicating with sort -u yields the 4 unique client IPs.'
            : 'Extract the first space-delimited field with cut -d " " -f 1 logs/access.log and pipe to sort -u.',
          saferAlternative: null
        };
      }
    },

    // DEVOPS
    {
      id: 'ops-1',
      difficulty: 'DevOps',
      xp: 45,
      title: 'Recursive Codebase Search',
      prompt: 'Search recursively inside src/ for all "TODO" comments and show filenames with line numbers.',
      context: 'Before shipping a release, engineers often scan source directories for unfinished TODO markers.',
      hints: [
        'grep -r searches directories recursively, and -n prints line numbers.',
        'Try: grep -rn "TODO" src/'
      ],
      solution: 'grep -rn "TODO" src/',
      validate(ctx) {
        const { normCmd, result } = ctx;
        const hasGrep = /\bgrep\b/.test(normCmd);
        const hasR = /-[a-zA-Z]*r/.test(normCmd);
        const hasN = /-[a-zA-Z]*n/.test(normCmd);
        const passed =
          hasGrep &&
          hasR &&
          hasN &&
          !result.error &&
          result.stdout.includes('app.js:2:') &&
          result.stdout.includes('utils.js:2:');
        return {
          passed,
          matchedIntent: 'Recursively search src/ for TODO with line numbers',
          explanation: passed
            ? 'Excellent! grep -rn pinpoints every TODO across nested source files along with exact line numbers.'
            : 'Use grep -rn "TODO" src/ to search recursively and display line numbers.',
          saferAlternative: null
        };
      }
    },
    {
      id: 'ops-2',
      difficulty: 'DevOps',
      xp: 40,
      title: 'Audit Folder Disk Usage',
      prompt: 'Check the human-readable total disk usage summary of the logs/ directory.',
      context: 'Runaway logs are a top cause of production outages; du -sh quickly summarizes folder size.',
      hints: [
        'Use du with -s (summary) and -h (human-readable).',
        'Run: du -sh logs/'
      ],
      solution: 'du -sh logs/',
      validate(ctx) {
        const { normCmd, result } = ctx;
        const hasDu = /\bdu\b/.test(normCmd);
        const hasS = /-[a-zA-Z]*s/.test(normCmd);
        const hasH = /-[a-zA-Z]*h/.test(normCmd);
        const passed = hasDu && hasS && hasH && /logs/.test(normCmd) && !result.error;
        return {
          passed,
          matchedIntent: 'Summarize human-readable disk usage for logs/',
          explanation: passed
            ? 'Nice! du -sh reports a single human-friendly total instead of listing every nested file.'
            : 'Run du -sh logs/ to get a summary in human-readable units.',
          saferAlternative: null
        };
      }
    },
    {
      id: 'ops-3',
      difficulty: 'DevOps',
      xp: 45,
      title: 'Inspect Running Node Process',
      prompt: 'List running processes and filter the output to find the active node process.',
      context: 'Combining ps with grep lets you confirm service PIDs and startup flags on a server.',
      hints: [
        'Use ps aux (or ps -ef) to list all processes.',
        'Pipe into grep: ps aux | grep node'
      ],
      solution: 'ps aux | grep node',
      validate(ctx) {
        const { normCmd, result } = ctx;
        const hasPs = /\bps\b/.test(normCmd);
        const hasPipeGrep = /\|\s*grep\b/.test(normCmd) && /node/.test(normCmd);
        const passed = hasPs && hasPipeGrep && !result.error && result.stdout.includes('589');
        return {
          passed,
          matchedIntent: 'List processes and filter for node',
          explanation: passed
            ? 'Found PID 589 (node src/app.js --port 8080)! Filtering ps output is standard DevOps triage.'
            : 'Run ps aux | grep node (or ps -ef | grep node) to inspect the node process.',
          saferAlternative: null
        };
      }
    },
    {
      id: 'ops-4',
      difficulty: 'DevOps',
      xp: 40,
      title: 'Create Safe Config Backup',
      prompt: 'Create a backup copy of config/nginx.conf named config/nginx.conf.bak before editing.',
      context: 'Taking a quick .bak copy ensures instant rollback if a config change breaks nginx.',
      hints: [
        'Use the cp command with source first and destination second.',
        'Run: cp config/nginx.conf config/nginx.conf.bak'
      ],
      solution: 'cp config/nginx.conf config/nginx.conf.bak',
      validate(ctx) {
        const orig = resolveNode(ctx.vfs, '/home/student/workspace/config/nginx.conf');
        const bak = resolveNode(ctx.vfs, '/home/student/workspace/config/nginx.conf.bak');
        const passed = !!(orig && bak && bak.type === 'file' && orig.content === bak.content);
        return {
          passed,
          matchedIntent: 'Copy config/nginx.conf to config/nginx.conf.bak',
          explanation: passed
            ? 'Backup verified! Both config/nginx.conf and config/nginx.conf.bak exist with identical content.'
            : 'Copy the file with: cp config/nginx.conf config/nginx.conf.bak',
          saferAlternative: 'Use cp -i in interactive sessions so you never overwrite an older backup silently.'
        };
      }
    }
  ];

  // --------------------------------------------------------------------------
  // 4. Safety Guardrails & Dry-Run Hazard Detector
  // --------------------------------------------------------------------------
  function inspectSafety(rawCmd) {
    const trimmed = rawCmd.trim();
    if (!trimmed) return { level: 'safe' };

    const blockedRules = [
      {
        regex: /\brm\s+(-[a-zA-Z]*r[a-zA-Z]*f|-[a-zA-Z]*f[a-zA-Z]*r|-r\s+-f|-f\s+-r)\s+(\/($|\s|\*)|~\/?\*?(\s|$)|\*(\s|$))/i,
        pattern: 'rm -rf / or rm -rf * / ~',
        title: 'BLOCKED — Simulated Hazard (Catastrophic Recursive Delete)',
        reason:
          'Running recursive force-delete against /, ~, or an unguarded * wipes operating system binaries, user data, and mounted volumes with zero confirmation.',
        safeAlternative: 'ls -la <target_dir> && rm -ri <specific_folder>'
      },
      {
        regex: /\bchmod\s+(-R\s+)?0?777\b/i,
        pattern: 'chmod 777',
        title: 'BLOCKED — Simulated Hazard (World-Writable Permissions)',
        reason:
          'chmod 777 grants read, write, and execute rights to every user and compromised service account on the machine, creating severe privilege-escalation and tampering risks.',
        safeAlternative: 'chmod 755 scripts/deploy.sh   # or chmod 644 config/app.conf'
      },
      {
        regex: /\b(curl|wget)\b[^|]*\|\s*(sudo\s+)?(sh|bash|zsh)\b/i,
        pattern: 'curl | sh (Pipe Remote Script to Shell)',
        title: 'BLOCKED — Simulated Hazard (Unverified Remote Code Execution)',
        reason:
          'Piping a remote URL directly into sh/bash executes arbitrary code before you can inspect it—and a truncated download can execute half a script unpredictably.',
        safeAlternative: 'curl -fsSL https://example.com/install.sh -o install.sh && less install.sh'
      },
      {
        regex: /\bdd\b.*\bof=\/dev\//i,
        pattern: 'dd ... of=/dev/*',
        title: 'BLOCKED — Simulated Hazard (Raw Block Device Overwrite)',
        reason:
          'Writing raw bytes directly to /dev/sda or /dev/nvme* bypasses the filesystem and destroys partition tables and data irreversibly.',
        safeAlternative: 'lsblk   # Always inspect target block devices before imaging'
      },
      {
        regex: /\bmkfs(\.[a-z0-9]+)?\b/i,
        pattern: 'mkfs (Format Filesystem)',
        title: 'BLOCKED — Simulated Hazard (Disk Partition Format)',
        reason:
          'mkfs formats a block device or partition from scratch, immediately erasing all existing files and metadata on that volume.',
        safeAlternative: 'df -h   # Check mounted filesystems without modifying disks'
      },
      {
        regex: /:\(\)\s*\{\s*:\|:&\s*\};\s*:/,
        pattern: ':(){ :|:& };: (Fork Bomb)',
        title: 'BLOCKED — Simulated Hazard (Denial-of-Service Fork Bomb)',
        reason:
          'A fork bomb recursively spawns background processes exponentially until CPU and PID limits are exhausted, freezing the host.',
        safeAlternative: 'ulimit -u   # Inspect per-user process limits safely'
      },
      {
        regex: />\s*\/dev\/(sd[a-z]|nvme\d|vd[a-z]|hd[a-z])/i,
        pattern: '> /dev/sd* (Raw Disk Redirection)',
        title: 'BLOCKED — Simulated Hazard (Direct Disk Truncation)',
        reason: 'Redirecting stdout to a block device overwrites raw disk sectors and corrupts the OS.',
        safeAlternative: 'echo "test" > ./output.txt   # Write to a local workspace file'
      },
      {
        regex: /\b(shutdown|reboot|halt|poweroff)\b/i,
        pattern: 'shutdown / reboot',
        title: 'BLOCKED — Simulated Hazard (Host Availability Disruption)',
        reason: 'Shutting down or rebooting a shared or production host terminates active services and connections.',
        safeAlternative: 'uptime   # Check host uptime safely'
      }
    ];

    for (const rule of blockedRules) {
      if (rule.regex.test(trimmed)) {
        return { level: 'blocked', ...rule };
      }
    }

    // Dry-run caution checks (allowed in sandbox, but warns user)
    if (/\brm\s+-[a-zA-Z]*r/.test(trimmed)) {
      return {
        level: 'caution',
        pattern: 'rm -r (Recursive Delete)',
        title: 'Dry-Run Safety Notice — Recursive Removal',
        reason:
          'In real Linux there is no Trash bin. Recursive rm permanently deletes every nested file and folder inside the target.',
        safeAlternative: 'ls -la <target>   # Always preview contents before deleting'
      };
    }

    if (/[^>]>\s*[^>\s&]/.test(trimmed) && !/\/dev\/null/.test(trimmed)) {
      return {
        level: 'caution',
        pattern: '> (Truncate / Overwrite Redirect)',
        title: 'Dry-Run Safety Notice — Output Redirection Overwrites',
        reason:
          'Single ">" silently overwrites the destination file if it already exists. Use ">>" when you intend to append.',
        safeAlternative: 'command >> file.txt   # Append safely without erasing prior lines'
      };
    }

    if (/\bchmod\b/.test(trimmed)) {
      return {
        level: 'caution',
        pattern: 'chmod (Permission Modification)',
        title: 'Dry-Run Safety Notice — Permission Change',
        reason:
          'Changing permissions affects who can read secrets or execute scripts. Verify with ls -l afterward.',
        safeAlternative: 'ls -l <file>   # Verify resulting permission bits'
      };
    }

    return { level: 'safe' };
  }

  // --------------------------------------------------------------------------
  // 5. Shell Tokenizer & Anatomy Highlighter
  // --------------------------------------------------------------------------
  function splitShellTokens(str) {
    const tokens = [];
    let current = '';
    let quote = null;

    for (let i = 0; i < str.length; i++) {
      const ch = str[i];
      if (quote) {
        if (ch === quote) {
          quote = null;
        } else {
          current += ch;
        }
      } else if (ch === '"' || ch === "'") {
        quote = ch;
      } else if (/\s/.test(ch)) {
        if (current) {
          tokens.push(current);
          current = '';
        }
      } else if (ch === '|' || ch === ';') {
        if (current) {
          tokens.push(current);
          current = '';
        }
        tokens.push(ch);
      } else if (ch === '&' && str[i + 1] === '&') {
        if (current) {
          tokens.push(current);
          current = '';
        }
        tokens.push('&&');
        i++;
      } else if (ch === '>' && str[i + 1] === '>') {
        if (current) {
          tokens.push(current);
          current = '';
        }
        tokens.push('>>');
        i++;
      } else if (ch === '>') {
        if (current) {
          tokens.push(current);
          current = '';
        }
        tokens.push('>');
      } else {
        current += ch;
      }
    }
    if (current) tokens.push(current);
    return tokens;
  }

  function classifyAnatomy(rawCmd) {
    const tokens = splitShellTokens(rawCmd.trim());
    const annotated = [];
    let expectBinary = true;
    let expectRedirectTarget = false;
    let activeBinary = '';

    for (let i = 0; i < tokens.length; i++) {
      const tok = tokens[i];
      if (tok === '|' || tok === '&&' || tok === ';') {
        annotated.push({ text: tok, type: 'pipe', label: tok === '|' ? 'Pipe' : 'Chain' });
        expectBinary = true;
        expectRedirectTarget = false;
        activeBinary = '';
        continue;
      }
      if (tok === '>' || tok === '>>') {
        annotated.push({ text: tok, type: 'redirect', label: tok === '>>' ? 'Append' : 'Overwrite' });
        expectRedirectTarget = true;
        continue;
      }
      if (expectRedirectTarget) {
        annotated.push({ text: tok, type: 'path', label: 'Out File' });
        expectRedirectTarget = false;
        continue;
      }
      if (expectBinary) {
        annotated.push({ text: tok, type: 'binary', label: 'Binary' });
        activeBinary = tok;
        expectBinary = false;
        continue;
      }
      if (tok.startsWith('-')) {
        annotated.push({ text: tok, type: 'flag', label: 'Flag' });
        continue;
      }
      // Heuristic: pattern arg for grep, -name arg for find, mode arg for chmod
      const prev = tokens[i - 1] || '';
      if (
        (activeBinary === 'grep' && !annotated.some((a, idx) => idx > 0 && a.type === 'pattern' && !tokens.slice(0, idx).includes('|'))) ||
        prev === '-name' ||
        prev === '-iname' ||
        prev === '-d' ||
        (activeBinary === 'chmod' && /^([ugoa]*[+-=][rwx]+|[0-7]{3,4})$/.test(tok))
      ) {
        annotated.push({
          text: tok,
          type: 'pattern',
          label: activeBinary === 'chmod' ? 'Mode' : 'Pattern'
        });
        continue;
      }
      annotated.push({ text: tok, type: 'path', label: 'Path/Arg' });
    }
    return annotated;
  }

  // --------------------------------------------------------------------------
  // 6. Virtual Filesystem Helpers
  // --------------------------------------------------------------------------
  function normalizePath(cwd, inputPath) {
    if (!inputPath || inputPath === '.') return cwd;
    let p = inputPath;
    if (p === '~') return HOME_PATH;
    if (p.startsWith('~/')) p = HOME_PATH + p.slice(1);
    if (!p.startsWith('/')) {
      p = (cwd === '/' ? '' : cwd) + '/' + p;
    }
    const parts = p.split('/').filter(Boolean);
    const stack = [];
    for (const part of parts) {
      if (part === '.') continue;
      if (part === '..') {
        stack.pop();
      } else {
        stack.push(part);
      }
    }
    return '/' + stack.join('/');
  }

  function resolveNode(vfsRoot, absPath) {
    if (absPath === '/') return vfsRoot;
    const parts = absPath.split('/').filter(Boolean);
    let curr = vfsRoot;
    for (const part of parts) {
      if (!curr || curr.type !== 'dir' || !curr.children[part]) return null;
      curr = curr.children[part];
    }
    return curr;
  }

  function resolveParentAndName(vfsRoot, absPath) {
    const parts = absPath.split('/').filter(Boolean);
    if (parts.length === 0) return { parent: null, name: '' };
    const name = parts.pop();
    const parentPath = '/' + parts.join('/');
    return { parent: resolveNode(vfsRoot, parentPath), name, parentPath };
  }

  function cloneNode(node) {
    return JSON.parse(JSON.stringify(node));
  }

  function formatPerms(node) {
    const prefix = node.type === 'dir' ? 'd' : '-';
    const octal = parseInt(node.mode, 8);
    const bits = [4, 2, 1];
    const chars = ['r', 'w', 'x'];
    let out = '';
    for (let shift = 6; shift >= 0; shift -= 3) {
      const triad = (octal >> shift) & 7;
      for (let i = 0; i < 3; i++) {
        out += triad & bits[i] ? chars[i] : '-';
      }
    }
    return prefix + out;
  }

  function getNodeSize(node) {
    if (node.type === 'dir') return 4096;
    return (node.content || '').length;
  }

  function formatHumanSize(bytes) {
    if (bytes < 1024) return `${bytes}B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)}K`;
    return `${(bytes / (1024 * 1024)).toFixed(1)}M`;
  }

  function globToRegex(glob) {
    const escaped = glob.replace(/[.+^${}()|[\]\\]/g, '\\$&').replace(/\*/g, '.*').replace(/\?/g, '.');
    return new RegExp('^' + escaped + '$');
  }

  function formatPromptPath(cwd) {
    if (cwd === HOME_PATH) return '~';
    if (cwd.startsWith(HOME_PATH + '/')) return '~' + cwd.slice(HOME_PATH.length);
    return cwd;
  }

  // --------------------------------------------------------------------------
  // 7. Simulated Command Executor (Pipes, Redirects, Chaining)
  // --------------------------------------------------------------------------
  function splitChainedCommands(raw) {
    const segments = [];
    let current = '';
    let quote = null;
    for (let i = 0; i < raw.length; i++) {
      const ch = raw[i];
      if (quote) {
        if (ch === quote) quote = null;
        current += ch;
      } else if (ch === '"' || ch === "'") {
        quote = ch;
        current += ch;
      } else if (ch === ';') {
        segments.push({ cmd: current.trim(), op: ';' });
        current = '';
      } else if (ch === '&' && raw[i + 1] === '&') {
        segments.push({ cmd: current.trim(), op: '&&' });
        current = '';
        i++;
      } else {
        current += ch;
      }
    }
    if (current.trim()) segments.push({ cmd: current.trim(), op: null });
    return segments;
  }

  function splitPipeline(segment) {
    const parts = [];
    let current = '';
    let quote = null;
    for (let i = 0; i < segment.length; i++) {
      const ch = segment[i];
      if (quote) {
        if (ch === quote) quote = null;
        current += ch;
      } else if (ch === '"' || ch === "'") {
        quote = ch;
        current += ch;
      } else if (ch === '|') {
        parts.push(current.trim());
        current = '';
      } else {
        current += ch;
      }
    }
    if (current.trim()) parts.push(current.trim());
    return parts;
  }

  function parseRedirect(tokens) {
    let redirect = null;
    const clean = [];
    for (let i = 0; i < tokens.length; i++) {
      if (tokens[i] === '>' || tokens[i] === '>>') {
        const mode = tokens[i];
        const target = tokens[i + 1];
        redirect = { mode, target };
        i++;
      } else {
        clean.push(tokens[i]);
      }
    }
    return { cleanTokens: clean, redirect };
  }

  function executeSingleStage(tokens, stdin, state) {
    const cmd = tokens[0];
    const args = tokens.slice(1);

    const parseFlagsAndArgs = (argList, valueFlags = new Set()) => {
      const flags = new Set();
      const positional = [];
      const flagValues = {};
      for (let i = 0; i < argList.length; i++) {
        const a = argList[i];
        if (a.startsWith('--') && a.length > 2) {
          flags.add(a);
        } else if (a.startsWith('-') && a.length > 1) {
          if (valueFlags.has(a) && i + 1 < argList.length) {
            flags.add(a);
            flagValues[a] = argList[++i];
          } else if (/^-\d+$/.test(a)) {
            flagValues['-n'] = a.slice(1);
            flags.add('-n');
          } else {
            // Check e.g. -n5 or combined -la
            if (a.startsWith('-n') && /^\d+$/.test(a.slice(2))) {
              flags.add('-n');
              flagValues['-n'] = a.slice(2);
            } else {
              for (const ch of a.slice(1)) {
                const f = '-' + ch;
                if (valueFlags.has(f) && i + 1 < argList.length && ch === a[a.length - 1]) {
                  flags.add(f);
                  flagValues[f] = argList[++i];
                } else {
                  flags.add(f);
                }
              }
            }
          }
        } else {
          positional.push(a);
        }
      }
      return { flags, positional, flagValues };
    };

    const readFileArg = (filePath) => {
      const abs = normalizePath(state.cwd, filePath);
      const node = resolveNode(state.vfs, abs);
      if (!node) return { err: `${cmd}: ${filePath}: No such file or directory` };
      if (node.type === 'dir') return { err: `${cmd}: ${filePath}: Is a directory` };
      return { content: node.content, abs, node };
    };

    switch (cmd) {
      case 'help': {
        return {
          stdout: [
            'Available simulated Linux commands:',
            '  Navigation & Files : pwd, ls [-la], cd, mkdir [-p], touch, cp [-r], mv, rm [-rf], chmod',
            '  Viewing & Search   : cat [-n], head [-n N], tail [-n N], grep [-incvr], find [-name -type]',
            '  Text & Pipelines   : wc [-lwc], sort [-rnu], uniq [-c], cut [-d -f], echo, |, >, >>, &&',
            '  System & DevOps    : ps [aux|-ef], du [-sh], df [-h], git [status|log|branch], whoami, date, history, clear'
          ].join('\n')
        };
      }

      case 'clear': {
        return { clear: true, stdout: '' };
      }

      case 'pwd': {
        return { stdout: state.cwd };
      }

      case 'whoami': {
        return { stdout: 'student' };
      }

      case 'id': {
        return { stdout: 'uid=1000(student) gid=1000(student) groups=1000(student),27(sudo)' };
      }

      case 'uname': {
        return {
          stdout: args.includes('-a')
            ? 'Linux coach-sandbox 6.8.0-generic #42-Ubuntu SMP x86_64 GNU/Linux'
            : 'Linux'
        };
      }

      case 'date': {
        return { stdout: new Date().toUTCString() };
      }

      case 'history': {
        return {
          stdout: state.history
            .map((h, idx) => `  ${String(idx + 1).padStart(3, ' ')}  ${h}`)
            .join('\n')
        };
      }

      case 'which': {
        if (!args[0]) return { error: 'which: missing command operand' };
        return CMD_DOCS[args[0]]
          ? { stdout: `/usr/bin/${args[0]}` }
          : { error: `which: no ${args[0]} in (/usr/local/bin:/usr/bin:/bin)` };
      }

      case 'man': {
        const target = args[0];
        if (!target) return { error: 'What manual page do you want?' };
        const doc = CMD_DOCS[target];
        if (!doc) return { error: `No manual entry for ${target} in sandbox.` };
        const flagLines = Object.entries(doc.flags)
          .map(([k, v]) => `    ${k.padEnd(8, ' ')} ${v}`)
          .join('\n');
        return {
          stdout: `NAME\n    ${target} - ${doc.summary}\n\nSYNOPSIS\n    ${doc.syntax}\n${
            flagLines ? `\nOPTIONS\n${flagLines}` : ''
          }`
        };
      }

      case 'echo': {
        return { stdout: args.join(' ') };
      }

      case 'cd': {
        const rawTarget = args[0] || '~';
        const target = rawTarget === '-' ? state.prevCwd : normalizePath(state.cwd, rawTarget);
        const node = resolveNode(state.vfs, target);
        if (!node) return { error: `cd: ${rawTarget}: No such file or directory` };
        if (node.type !== 'dir') return { error: `cd: ${rawTarget}: Not a directory` };
        state.prevCwd = state.cwd;
        state.cwd = target;
        return { stdout: '' };
      }

      case 'ls': {
        const { flags, positional } = parseFlagsAndArgs(args);
        const showAll = flags.has('-a') || flags.has('--all');
        const longFmt = flags.has('-l');
        const human = flags.has('-h');
        const targetArg = positional[0] || '.';
        const abs = normalizePath(state.cwd, targetArg);
        const node = resolveNode(state.vfs, abs);

        if (!node) return { error: `ls: cannot access '${targetArg}': No such file or directory` };

        const formatEntry = (name, entry) => {
          const isDir = entry.type === 'dir';
          const isExec = !isDir && (parseInt(entry.mode, 8) & 0o111) !== 0;
          const displayName = isDir ? `${name}/` : name;
          if (!longFmt) return { name: displayName, isDir, isExec, hidden: name.startsWith('.') };
          const sizeStr = human ? formatHumanSize(getNodeSize(entry)).padStart(5, ' ') : String(getNodeSize(entry)).padStart(5, ' ');
          return {
            line: `${formatPerms(entry)} 1 ${entry.owner} ${entry.group} ${sizeStr} ${entry.mtime} ${displayName}`,
            isDir,
            isExec,
            hidden: name.startsWith('.'),
            name: displayName
          };
        };

        if (node.type === 'file') {
          const item = formatEntry(abs.split('/').pop(), node);
          return { stdout: longFmt ? item.line : item.name };
        }

        let names = Object.keys(node.children).sort();
        if (!showAll) names = names.filter((n) => !n.startsWith('.'));

        if (longFmt) {
          const lines = [];
          if (showAll) {
            lines.push(`${formatPerms(node)} 2 ${node.owner} ${node.group}  4096 ${node.mtime} ./`);
            lines.push(`drwxr-xr-x 2 ${node.owner} ${node.group}  4096 ${node.mtime} ../`);
          }
          for (const n of names) {
            lines.push(formatEntry(n, node.children[n]).line);
          }
          return { stdout: lines.join('\n'), isLs: true };
        } else {
          return {
            stdout: names.map((n) => (node.children[n].type === 'dir' ? `${n}/` : n)).join('  '),
            isLs: true
          };
        }
      }

      case 'cat':
      case 'less':
      case 'more': {
        const { flags, positional } = parseFlagsAndArgs(args);
        const numbered = flags.has('-n');
        let text = '';
        if (positional.length === 0) {
          if (stdin === null) return { error: `${cmd}: missing file operand` };
          text = stdin;
        } else {
          const chunks = [];
          for (const p of positional) {
            const res = readFileArg(p);
            if (res.err) return { error: res.err };
            chunks.push(res.content);
          }
          text = chunks.join('');
        }
        const trimmedEnd = text.replace(/\n$/, '');
        if (!trimmedEnd) return { stdout: '' };
        if (numbered) {
          return {
            stdout: trimmedEnd
              .split('\n')
              .map((line, i) => `${String(i + 1).padStart(4, ' ')}  ${line}`)
              .join('\n')
          };
        }
        return { stdout: trimmedEnd };
      }

      case 'head':
      case 'tail': {
        const { positional, flagValues } = parseFlagsAndArgs(args, new Set(['-n']));
        const count = Math.max(1, parseInt(flagValues['-n'] || '10', 10) || 10);
        let text = '';
        if (positional.length === 0) {
          if (stdin === null) return { error: `${cmd}: missing file operand` };
          text = stdin;
        } else {
          const res = readFileArg(positional[0]);
          if (res.err) return { error: res.err };
          text = res.content;
        }
        const lines = text.replace(/\n$/, '').split('\n');
        const sliced = cmd === 'head' ? lines.slice(0, count) : lines.slice(-count);
        return { stdout: sliced.join('\n') };
      }

      case 'grep': {
        const { flags, positional } = parseFlagsAndArgs(args);
        if (positional.length === 0) return { error: 'grep: missing search pattern' };
        const pattern = positional[0];
        const targets = positional.slice(1);
        const ignoreCase = flags.has('-i');
        const lineNums = flags.has('-n');
        const countOnly = flags.has('-c');
        const invert = flags.has('-v');
        const recursive = flags.has('-r') || flags.has('-R');
        const regex = new RegExp(pattern, ignoreCase ? 'i' : '');

        const matchLines = (text, prefix = '') => {
          const lines = text.replace(/\n$/, '').split('\n');
          const matched = [];
          lines.forEach((line, idx) => {
            const isMatch = regex.test(line);
            if ((isMatch && !invert) || (!isMatch && invert)) {
              const numPart = lineNums ? `${idx + 1}:` : '';
              matched.push(`${prefix}${numPart}${line}`);
            }
          });
          return matched;
        };

        if (targets.length === 0 && !recursive) {
          if (stdin === null) return { error: 'grep: missing file operand' };
          const resLines = matchLines(stdin);
          return { stdout: countOnly ? String(resLines.length) : resLines.join('\n'), grepPattern: countOnly ? null : pattern };
        }

        const searchTargets = targets.length ? targets : ['.'];
        const allMatches = [];
        let totalCount = 0;

        const walkDir = (dirNode, relPrefix) => {
          for (const [name, child] of Object.entries(dirNode.children).sort()) {
            const nextRel = relPrefix === '.' ? name : `${relPrefix}/${name}`;
            if (child.type === 'dir') {
              walkDir(child, nextRel);
            } else {
              const hits = matchLines(child.content, `${nextRel}:`);
              totalCount += hits.length;
              allMatches.push(...hits);
            }
          }
        };

        for (const t of searchTargets) {
          const abs = normalizePath(state.cwd, t);
          const node = resolveNode(state.vfs, abs);
          if (!node) return { error: `grep: ${t}: No such file or directory` };
          if (node.type === 'dir') {
            if (!recursive) return { error: `grep: ${t}: Is a directory (use -r for recursive search)` };
            walkDir(node, t.replace(/\/+$/, ''));
          } else {
            const prefix = searchTargets.length > 1 ? `${t}:` : '';
            const hits = matchLines(node.content, prefix);
            totalCount += hits.length;
            allMatches.push(...hits);
          }
        }

        return {
          stdout: countOnly ? String(totalCount) : allMatches.join('\n'),
          grepPattern: countOnly ? null : pattern
        };
      }

      case 'find': {
        // Parse find paths and predicates (-name, -iname, -type, -maxdepth)
        let startArg = '.';
        let idx = 0;
        if (args[0] && !args[0].startsWith('-')) {
          startArg = args[0];
          idx = 1;
        }
        let nameGlob = null;
        let nameInsensitive = false;
        let typeFilter = null;
        let maxDepth = Infinity;

        for (; idx < args.length; idx++) {
          if (args[idx] === '-name' && args[idx + 1]) {
            nameGlob = args[++idx];
          } else if (args[idx] === '-iname' && args[idx + 1]) {
            nameGlob = args[++idx];
            nameInsensitive = true;
          } else if (args[idx] === '-type' && args[idx + 1]) {
            typeFilter = args[++idx];
          } else if (args[idx] === '-maxdepth' && args[idx + 1]) {
            maxDepth = parseInt(args[++idx], 10);
          }
        }

        const startAbs = normalizePath(state.cwd, startArg);
        const startNode = resolveNode(state.vfs, startAbs);
        if (!startNode) return { error: `find: '${startArg}': No such file or directory` };

        const nameRe = nameGlob
          ? new RegExp(globToRegex(nameGlob).source, nameInsensitive ? 'i' : '')
          : null;
        const results = [];

        const walk = (node, relPath, depth) => {
          const baseName = relPath.split('/').pop();
          const typeMatches =
            !typeFilter || (typeFilter === 'f' && node.type === 'file') || (typeFilter === 'd' && node.type === 'dir');
          const nameMatches = !nameRe || nameRe.test(baseName);
          if (typeMatches && nameMatches) results.push(relPath);

          if (node.type === 'dir' && depth < maxDepth) {
            for (const [childName, childNode] of Object.entries(node.children).sort()) {
              const nextRel = relPath === '.' ? `./${childName}` : `${relPath.replace(/\/+$/, '')}/${childName}`;
              walk(childNode, nextRel, depth + 1);
            }
          }
        };

        walk(startNode, startArg.replace(/\/+$/, '') || '.', 0);
        return { stdout: results.join('\n') };
      }

      case 'wc': {
        const { flags, positional } = parseFlagsAndArgs(args);
        let text = '';
        let suffix = '';
        if (positional.length === 0) {
          if (stdin === null) return { error: 'wc: missing file operand' };
          text = stdin;
        } else {
          const res = readFileArg(positional[0]);
          if (res.err) return { error: res.err };
          text = res.content;
          suffix = ' ' + positional[0];
        }
        const lines = text ? text.replace(/\n$/, '').split('\n').length : 0;
        const words = text.trim() ? text.trim().split(/\s+/).length : 0;
        const bytes = text.length;
        if (flags.has('-l')) return { stdout: `${lines}${suffix}` };
        if (flags.has('-w')) return { stdout: `${words}${suffix}` };
        if (flags.has('-c')) return { stdout: `${bytes}${suffix}` };
        return { stdout: `${lines} ${words} ${bytes}${suffix}` };
      }

      case 'sort': {
        const { flags, positional } = parseFlagsAndArgs(args);
        let text = stdin;
        if (positional.length > 0) {
          const res = readFileArg(positional[0]);
          if (res.err) return { error: res.err };
          text = res.content;
        }
        if (text === null) return { error: 'sort: missing input' };
        let lines = text.trim() ? text.replace(/\n$/, '').split('\n') : [];
        if (flags.has('-n')) {
          lines.sort((a, b) => parseFloat(a) - parseFloat(b));
        } else {
          lines.sort();
        }
        if (flags.has('-r')) lines.reverse();
        if (flags.has('-u')) lines = Array.from(new Set(lines));
        return { stdout: lines.join('\n') };
      }

      case 'uniq': {
        const { flags, positional } = parseFlagsAndArgs(args);
        let text = stdin;
        if (positional.length > 0) {
          const res = readFileArg(positional[0]);
          if (res.err) return { error: res.err };
          text = res.content;
        }
        if (text === null) return { error: 'uniq: missing input' };
        const lines = text.trim() ? text.replace(/\n$/, '').split('\n') : [];
        const out = [];
        for (const line of lines) {
          if (out.length && out[out.length - 1].line === line) {
            out[out.length - 1].count++;
          } else {
            out.push({ line, count: 1 });
          }
        }
        return {
          stdout: flags.has('-c')
            ? out.map((o) => `${String(o.count).padStart(4, ' ')} ${o.line}`).join('\n')
            : out.map((o) => o.line).join('\n')
        };
      }

      case 'cut': {
        const { positional, flagValues } = parseFlagsAndArgs(args, new Set(['-d', '-f']));
        const delim = flagValues['-d'] !== undefined ? flagValues['-d'] : '\t';
        const fieldIdx = parseInt(flagValues['-f'] || '1', 10) - 1;
        let text = stdin;
        if (positional.length > 0) {
          const res = readFileArg(positional[0]);
          if (res.err) return { error: res.err };
          text = res.content;
        }
        if (text === null) return { error: 'cut: missing input' };
        const lines = text.trim() ? text.replace(/\n$/, '').split('\n') : [];
        return {
          stdout: lines.map((l) => l.split(delim)[fieldIdx] || '').join('\n')
        };
      }

      case 'awk': {
        // Basic support for awk '{print $N}' [file]
        const prog = args[0] || '';
        const match = prog.match(/\{print\s+\$(\d+)\}/);
        if (!match) return { error: 'awk: simulated sandbox supports {print $N} patterns.' };
        const col = parseInt(match[1], 10) - 1;
        let text = stdin;
        if (args[1]) {
          const res = readFileArg(args[1]);
          if (res.err) return { error: res.err };
          text = res.content;
        }
        if (text === null) return { error: 'awk: missing input' };
        const lines = text.trim() ? text.replace(/\n$/, '').split('\n') : [];
        return { stdout: lines.map((l) => l.trim().split(/\s+/)[col] || '').join('\n') };
      }

      case 'mkdir': {
        const { flags, positional } = parseFlagsAndArgs(args);
        if (positional.length === 0) return { error: 'mkdir: missing operand' };
        const createParents = flags.has('-p');

        for (const p of positional) {
          const abs = normalizePath(state.cwd, p);
          const parts = abs.split('/').filter(Boolean);
          let curr = state.vfs;
          for (let i = 0; i < parts.length; i++) {
            const name = parts[i];
            const isLast = i === parts.length - 1;
            if (!curr.children[name]) {
              if (!isLast && !createParents) {
                return { error: `mkdir: cannot create directory '${p}': No such file or directory (try -p)` };
              }
              curr.children[name] = {
                type: 'dir',
                mode: '0755',
                owner: 'student',
                group: 'student',
                mtime: 'Dec 18 08:45',
                children: {}
              };
            } else if (isLast && !createParents) {
              return { error: `mkdir: cannot create directory '${p}': File exists` };
            } else if (curr.children[name].type !== 'dir') {
              return { error: `mkdir: cannot create directory '${p}': Not a directory` };
            }
            curr = curr.children[name];
          }
        }
        return { stdout: '' };
      }

      case 'touch': {
        if (args.length === 0) return { error: 'touch: missing file operand' };
        for (const p of args) {
          const abs = normalizePath(state.cwd, p);
          const existing = resolveNode(state.vfs, abs);
          if (existing) {
            existing.mtime = 'Dec 18 08:46';
            continue;
          }
          const { parent, name } = resolveParentAndName(state.vfs, abs);
          if (!parent || parent.type !== 'dir') {
            return { error: `touch: cannot touch '${p}': No such file or directory` };
          }
          parent.children[name] = {
            type: 'file',
            mode: '0644',
            owner: 'student',
            group: 'student',
            mtime: 'Dec 18 08:46',
            content: ''
          };
        }
        return { stdout: '' };
      }

      case 'cp': {
        const { flags, positional } = parseFlagsAndArgs(args);
        if (positional.length < 2) return { error: 'cp: missing file operand' };
        const [srcArg, dstArg] = positional;
        const srcAbs = normalizePath(state.cwd, srcArg);
        const srcNode = resolveNode(state.vfs, srcAbs);
        if (!srcNode) return { error: `cp: cannot stat '${srcArg}': No such file or directory` };
        if (srcNode.type === 'dir' && !flags.has('-r') && !flags.has('-R')) {
          return { error: `cp: -r not specified; omitting directory '${srcArg}'` };
        }
        let dstAbs = normalizePath(state.cwd, dstArg);
        const dstNode = resolveNode(state.vfs, dstAbs);
        if (dstNode && dstNode.type === 'dir') {
          dstAbs = dstAbs + '/' + srcAbs.split('/').pop();
        }
        const { parent, name } = resolveParentAndName(state.vfs, dstAbs);
        if (!parent || parent.type !== 'dir') {
          return { error: `cp: cannot create '${dstArg}': No such file or directory` };
        }
        parent.children[name] = cloneNode(srcNode);
        return { stdout: '' };
      }

      case 'mv': {
        const { positional } = parseFlagsAndArgs(args);
        if (positional.length < 2) return { error: 'mv: missing file operand' };
        const [srcArg, dstArg] = positional;
        const srcAbs = normalizePath(state.cwd, srcArg);
        const srcNode = resolveNode(state.vfs, srcAbs);
        if (!srcNode) return { error: `mv: cannot stat '${srcArg}': No such file or directory` };
        let dstAbs = normalizePath(state.cwd, dstArg);
        const dstNode = resolveNode(state.vfs, dstAbs);
        if (dstNode && dstNode.type === 'dir') {
          dstAbs = dstAbs + '/' + srcAbs.split('/').pop();
        }
        const dstInfo = resolveParentAndName(state.vfs, dstAbs);
        const srcInfo = resolveParentAndName(state.vfs, srcAbs);
        if (!dstInfo.parent || dstInfo.parent.type !== 'dir') {
          return { error: `mv: cannot move '${srcArg}' to '${dstArg}': No such file or directory` };
        }
        dstInfo.parent.children[dstInfo.name] = srcNode;
        delete srcInfo.parent.children[srcInfo.name];
        return { stdout: '' };
      }

      case 'rm': {
        const { flags, positional } = parseFlagsAndArgs(args);
        const recursive = flags.has('-r') || flags.has('-R');
        const force = flags.has('-f');
        if (positional.length === 0) return { error: 'rm: missing operand' };
        for (const t of positional) {
          const abs = normalizePath(state.cwd, t);
          if (abs === '/' || abs === HOME_PATH) {
            return { error: `rm: safety guardrail refused removing '${abs}'` };
          }
          const node = resolveNode(state.vfs, abs);
          if (!node) {
            if (!force) return { error: `rm: cannot remove '${t}': No such file or directory` };
            continue;
          }
          if (node.type === 'dir' && !recursive) {
            return { error: `rm: cannot remove '${t}': Is a directory (use -r)` };
          }
          const { parent, name } = resolveParentAndName(state.vfs, abs);
          if (parent && parent.children[name]) {
            delete parent.children[name];
          }
        }
        return { stdout: '' };
      }

      case 'chmod': {
        const { positional } = parseFlagsAndArgs(args);
        if (positional.length < 2) return { error: 'chmod: missing operand (usage: chmod MODE FILE)' };
        const [modeArg, ...files] = positional;
        for (const f of files) {
          const abs = normalizePath(state.cwd, f);
          const node = resolveNode(state.vfs, abs);
          if (!node) return { error: `chmod: cannot access '${f}': No such file or directory` };
          if (/^[0-7]{3,4}$/.test(modeArg)) {
            node.mode = modeArg.padStart(4, '0');
          } else if (/^([ugoa]*)\+x$/.test(modeArg)) {
            const oct = parseInt(node.mode, 8) | 0o111;
            node.mode = '0' + oct.toString(8);
          } else if (/^([ugoa]*)-x$/.test(modeArg)) {
            const oct = parseInt(node.mode, 8) & ~0o111;
            node.mode = '0' + oct.toString(8).padStart(3, '0');
          } else {
            return { error: `chmod: unsupported mode '${modeArg}' (try +x, 755, or 644)` };
          }
        }
        return { stdout: '' };
      }

      case 'ps': {
        const header = 'USER       PID %CPU %MEM STAT TIME   COMMAND';
        const rows = MOCK_PROCESSES.map(
          (p) =>
            `${p.user.padEnd(9, ' ')} ${String(p.pid).padStart(4, ' ')}  ${p.cpu.padStart(4, ' ')} ${p.mem.padStart(4, ' ')} ${p.stat.padEnd(4, ' ')} ${p.time.padEnd(6, ' ')} ${p.cmd}`
        );
        return { stdout: [header, ...rows].join('\n') };
      }

      case 'df': {
        return {
          stdout: [
            'Filesystem      Size  Used Avail Use% Mounted on',
            '/dev/vda1        40G   14G   24G  37% /',
            'tmpfs           2.0G   12M  2.0G   1% /dev/shm'
          ].join('\n')
        };
      }

      case 'du': {
        const { flags, positional } = parseFlagsAndArgs(args);
        const target = positional[0] || '.';
        const abs = normalizePath(state.cwd, target);
        const node = resolveNode(state.vfs, abs);
        if (!node) return { error: `du: cannot access '${target}': No such file or directory` };

        const calcBytes = (n) => {
          if (n.type === 'file') return Math.max(4096, n.content.length);
          let sum = 4096;
          for (const c of Object.values(n.children)) sum += calcBytes(c);
          return sum;
        };

        const human = flags.has('-h');
        const fmt = (b) => (human ? formatHumanSize(b) : String(Math.ceil(b / 1024)));
        if (flags.has('-s') || node.type === 'file') {
          return { stdout: `${fmt(calcBytes(node))}\t${target}` };
        }
        const lines = Object.entries(node.children).map(([n, child]) => `${fmt(calcBytes(child))}\t${target}/${n}`);
        lines.push(`${fmt(calcBytes(node))}\t${target}`);
        return { stdout: lines.join('\n') };
      }

      case 'git': {
        const sub = args[0] || 'status';
        if (sub === 'status') {
          return {
            stdout: [
              'On branch main',
              'Your branch is up to date with \'origin/main\'.',
              '',
              'Untracked files:',
              '  (use "git add <file>..." to include in what will be committed)',
              '\tlogs/access.log',
              '\tsrc/app.js'
            ].join('\n')
          };
        }
        if (sub === 'log') {
          return {
            stdout: [
              'commit 8f31c9a (HEAD -> main, origin/main)',
              'Author: student <student@coach.local>',
              'Date:   Fri Dec 18 08:10:00 2026 +0000',
              '',
              '    chore: initialize simulated workspace logs and scripts'
            ].join('\n')
          };
        }
        if (sub === 'branch') {
          return { stdout: '* main\n  feature/logging' };
        }
        return { error: `git: simulated subcommands are status, log, branch` };
      }

      default:
        return { error: `${cmd}: command not found (type 'help' for supported sandbox commands)` };
    }
  }

  function executeCommandLine(rawCmd, state) {
    const segments = splitChainedCommands(rawCmd);
    let combinedStdout = [];
    let lastError = null;
    let shouldClear = false;
    let grepPattern = null;

    for (const seg of segments) {
      if (!seg.cmd) continue;
      const stages = splitPipeline(seg.cmd);
      let pipeInput = null;
      let segError = null;
      let stageOut = '';

      for (let sIdx = 0; sIdx < stages.length; sIdx++) {
        const tokens = splitShellTokens(stages[sIdx]);
        if (!tokens.length) continue;
        const { cleanTokens, redirect } = parseRedirect(tokens);
        if (!cleanTokens.length) continue;

        const res = executeSingleStage(cleanTokens, pipeInput, state);
        if (res.clear) shouldClear = true;
        if (res.grepPattern) grepPattern = res.grepPattern;
        if (res.error) {
          segError = res.error;
          break;
        }
        stageOut = res.stdout || '';

        if (redirect && redirect.target) {
          const abs = normalizePath(state.cwd, redirect.target);
          const { parent, name } = resolveParentAndName(state.vfs, abs);
          if (!parent || parent.type !== 'dir') {
            segError = `bash: ${redirect.target}: No such file or directory`;
            break;
          }
          const payload = stageOut ? stageOut + '\n' : '';
          if (redirect.mode === '>>' && parent.children[name] && parent.children[name].type === 'file') {
            parent.children[name].content += payload;
          } else {
            parent.children[name] = {
              type: 'file',
              mode: '0644',
              owner: 'student',
              group: 'student',
              mtime: 'Dec 18 08:47',
              content: payload
            };
          }
          stageOut = '';
        }

        pipeInput = stageOut;
      }

      if (segError) {
        lastError = segError;
        if (seg.op === '&&') break;
      } else if (stageOut) {
        combinedStdout.push(stageOut);
      }
    }

    return {
      stdout: combinedStdout.join('\n'),
      error: lastError,
      clear: shouldClear,
      grepPattern
    };
  }

  // --------------------------------------------------------------------------
  // 8. Structured JSON Coach Engine (Flag Breakdown & Natural-Language Explain)
  // --------------------------------------------------------------------------
  const NL_MAPPINGS = [
    {
      match: /(count|how many).*(error|err)|error.*count/i,
      cmd: 'grep ERROR logs/access.log | wc -l',
      note: 'Searches logs/access.log for ERROR and pipes matching lines into wc -l to count them.'
    },
    {
      match: /(find|search|locate).*\.log|log files/i,
      cmd: 'find . -name "*.log"',
      note: 'Recursively walks from current directory (.) and finds files matching *.log.'
    },
    {
      match: /(hidden|dotfile|permission|detailed).*list|list.*(hidden|permission)/i,
      cmd: 'ls -la',
      note: 'Lists all files including hidden dotfiles (-a) with permissions and metadata (-l).'
    },
    {
      match: /(executable|runnable|permission).*script|chmod.*script/i,
      cmd: 'chmod +x scripts/deploy.sh',
      note: 'Adds execute permission safely without granting world-writable 777 access.'
    },
    {
      match: /(disk|space|size).*log|folder size/i,
      cmd: 'du -sh logs/',
      note: 'Summarizes total disk usage (-s) of logs/ in human-readable units (-h).'
    },
    {
      match: /(running|process|node|nginx)/i,
      cmd: 'ps aux | grep node',
      note: 'Lists all running processes and filters for lines containing node.'
    },
    {
      match: /(todo|recursive).*src|search code/i,
      cmd: 'grep -rn "TODO" src/',
      note: 'Recursively searches src/ (-r) for TODO and prints line numbers (-n).'
    }
  ];

  function buildFlagBreakdown(rawCmd) {
    const tokens = classifyAnatomy(rawCmd);
    const cards = [];
    let currentBinary = '';

    for (const tok of tokens) {
      if (tok.type === 'binary') {
        currentBinary = tok.text;
        const doc = CMD_DOCS[currentBinary];
        cards.push({
          token: tok.text,
          type: 'binary',
          title: `Binary: ${tok.text}`,
          description: doc ? doc.summary : 'Shell command or external utility.'
        });
      } else if (tok.type === 'flag') {
        const doc = CMD_DOCS[currentBinary];
        // Handle combined short flags like -la or -rn
        if (!tok.text.startsWith('--') && tok.text.length > 2 && doc && !doc.flags[tok.text]) {
          for (const ch of tok.text.slice(1)) {
            const single = '-' + ch;
            cards.push({
              token: single,
              type: 'flag',
              title: `Flag ${single} (from ${tok.text})`,
              description: (doc.flags && doc.flags[single]) || `Option ${single} for ${currentBinary}.`
            });
          }
        } else {
          cards.push({
            token: tok.text,
            type: 'flag',
            title: `Flag ${tok.text}`,
            description:
              (doc && doc.flags && doc.flags[tok.text]) || `Option passed to ${currentBinary || 'command'}.`
          });
        }
      } else if (tok.type === 'pipe') {
        cards.push({
          token: tok.text,
          type: 'pipe',
          title: tok.text === '|' ? 'Pipeline Operator (|)' : 'Command Chaining (&& / ;)',
          description:
            tok.text === '|'
              ? 'Streams stdout from the left command directly into stdin of the right command.'
              : tok.text === '&&'
              ? 'Runs the next command only if the previous command exited with status 0 (success).'
              : 'Runs the next command sequentially regardless of exit status.'
        });
      } else if (tok.type === 'redirect') {
        cards.push({
          token: tok.text,
          type: 'redirect',
          title: tok.text === '>>' ? 'Append Redirect (>>)' : 'Overwrite Redirect (>)',
          description:
            tok.text === '>>'
              ? 'Appends stdout to the end of the target file without erasing existing content.'
              : 'Redirects stdout to the target file, truncating/overwriting it if it already exists.'
        });
      } else if (tok.type === 'pattern') {
        const doc = CMD_DOCS[currentBinary];
        const modeDesc =
          currentBinary === 'chmod' && doc && doc.flags[tok.text]
            ? doc.flags[tok.text]
            : `Pattern / mode argument passed to ${currentBinary || 'command'}.`;
        cards.push({
          token: tok.text,
          type: 'pattern',
          title: `${tok.label}: ${tok.text}`,
          description: modeDesc
        });
      } else {
        cards.push({
          token: tok.text,
          type: 'path',
          title: `${tok.label}: ${tok.text}`,
          description: `Target file, directory, or positional argument for ${currentBinary || 'command'}.`
        });
      }
    }
    return cards;
  }

  function analyzeExplainQuery(rawInput) {
    const trimmed = rawInput.trim();
    if (!trimmed) return null;

    // Detect if natural language vs command
    const firstWord = splitShellTokens(trimmed)[0] || '';
    const looksLikeCommand =
      Boolean(CMD_DOCS[firstWord]) ||
      ['curl', 'wget', 'dd', 'mkfs', 'tar', 'shutdown', 'reboot'].includes(firstWord) ||
      trimmed.startsWith(':()') ||
      trimmed.includes('|') ||
      trimmed.includes(' -');

    let command = trimmed;
    let nlNote = null;

    if (!looksLikeCommand) {
      const matched = NL_MAPPINGS.find((m) => m.match.test(trimmed));
      if (matched) {
        command = matched.cmd;
        nlNote = matched.note;
      } else {
        command = 'ls -la';
        nlNote = `Interpreted "${trimmed}" into a safe workspace inspection starting point. Try specifying keywords like "logs", "count errors", "find", "chmod", or "disk".`;
      }
    }

    const safety = inspectSafety(command);
    const tokens = classifyAnatomy(command);
    const flags = buildFlagBreakdown(command);
    const primaryBin = (tokens.find((t) => t.type === 'binary') || {}).text || '';
    const doc = CMD_DOCS[primaryBin];

    // Simulated output preview on a disposable clone so Explain Mode never mutates user VFS
    let simOutput = '';
    if (safety.level === 'blocked') {
      simOutput = `[BLOCKED — Simulated Hazard]\n${safety.reason}`;
    } else {
      const tempState = { vfs: cloneNode(appState.vfs), cwd: appState.cwd, prevCwd: appState.prevCwd, history: [] };
      const simRes = executeCommandLine(command, tempState);
      simOutput = simRes.error ? simRes.error : simRes.stdout || '(command completed with no stdout)';
    }

    return {
      schemaVersion: '1.0',
      query: trimmed,
      resolvedCommand: command,
      naturalLanguageNote: nlNote,
      syntax: doc ? doc.syntax : command,
      safety,
      flagCards: flags,
      simulatedOutput: simOutput,
      edgeCases: (doc && doc.edgeCases) || ['Verify paths with ls or pwd before running state-changing commands.'],
      saferAlternative: safety.safeAlternative || (doc && doc.saferAlternative) || null
    };
  }

  // --------------------------------------------------------------------------
  // 9. Application State & Persistence
  // --------------------------------------------------------------------------
  const appState = {
    vfs: createInitialVFS(),
    cwd: INITIAL_CWD,
    prevCwd: INITIAL_CWD,
    history: [],
    historyIdx: -1,
    lastCommand: '',
    difficultyFilter: 'All',
    activeTaskId: TASKS[0].id,
    hintStep: 0,
    progress: loadProgress()
  };

  function loadProgress() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        return {
          xp: parsed.xp || 0,
          streak: parsed.streak || 0,
          completed: Array.isArray(parsed.completed) ? parsed.completed : []
        };
      }
    } catch (_) {
      // ignore storage errors
    }
    return { xp: 0, streak: 0, completed: [] };
  }

  function saveProgress() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(appState.progress));
    } catch (_) {
      // ignore storage errors
    }
  }

  // --------------------------------------------------------------------------
  // 10. DOM References
  // --------------------------------------------------------------------------
  const el = {
    xpValue: document.getElementById('xp-value'),
    streakValue: document.getElementById('streak-value'),
    completedValue: document.getElementById('completed-value'),
    resetProgressBtn: document.getElementById('reset-progress-btn'),

    terminalTitle: document.getElementById('terminal-title'),
    terminalOutput: document.getElementById('terminal-output'),
    terminalForm: document.getElementById('terminal-form'),
    terminalPrompt: document.getElementById('terminal-prompt'),
    terminalInput: document.getElementById('terminal-input'),
    autocompleteBar: document.getElementById('autocomplete-bar'),
    anatomyTokens: document.getElementById('anatomy-tokens'),

    copyLastBtn: document.getElementById('copy-last-btn'),
    clearTermBtn: document.getElementById('clear-term-btn'),
    resetFsBtn: document.getElementById('reset-fs-btn'),

    tabTask: document.getElementById('tab-task'),
    tabExplain: document.getElementById('tab-explain'),
    taskModeView: document.getElementById('task-mode-view'),
    explainModeView: document.getElementById('explain-mode-view'),
    safetyInspector: document.getElementById('safety-inspector'),

    difficultyFilters: document.getElementById('difficulty-filters'),
    prevTaskBtn: document.getElementById('prev-task-btn'),
    nextTaskBtn: document.getElementById('next-task-btn'),
    taskSelect: document.getElementById('task-select'),
    taskDiffBadge: document.getElementById('task-diff-badge'),
    taskXpBadge: document.getElementById('task-xp-badge'),
    taskStatusPill: document.getElementById('task-status-pill'),
    taskTitle: document.getElementById('task-title'),
    taskPrompt: document.getElementById('task-prompt'),
    taskContext: document.getElementById('task-context'),
    hintBtn: document.getElementById('hint-btn'),
    solutionBtn: document.getElementById('solution-btn'),
    hintBox: document.getElementById('hint-box'),
    taskFeedback: document.getElementById('task-feedback'),

    explainForm: document.getElementById('explain-form'),
    explainInput: document.getElementById('explain-input'),
    explainPresets: document.getElementById('explain-presets'),
    explainOutput: document.getElementById('explain-output'),

    breakdownCmdLabel: document.getElementById('breakdown-cmd-label'),
    flagCards: document.getElementById('flag-cards')
  };

  // --------------------------------------------------------------------------
  // 11. UI Rendering Helpers
  // --------------------------------------------------------------------------
  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function updateStatsUI() {
    el.xpValue.textContent = appState.progress.xp;
    el.streakValue.textContent = appState.progress.streak;
    el.completedValue.textContent = `${appState.progress.completed.length}/${TASKS.length}`;
  }

  function updatePromptUI() {
    const shortPath = formatPromptPath(appState.cwd);
    el.terminalPrompt.textContent = `student@coach:${shortPath}$`;
    el.terminalTitle.textContent = `student@coach: ${shortPath}`;
  }

  function renderWelcomeBanner() {
    const div = document.createElement('div');
    div.className = 'term-welcome';
    div.innerHTML = [
      '<strong>Linux Terminal Command Coach (v1.0)</strong> — Safe In-Memory Sandbox',
      'Current workspace: <code>~/workspace</code> · Files: <code>logs/</code>, <code>config/</code>, <code>src/</code>, <code>scripts/</code>, <code>data/</code>, <code>.env</code>',
      'Type <code>help</code> to list supported commands, or solve the active task on the right.'
    ].join('<br>');
    el.terminalOutput.appendChild(div);
  }

  function renderAnatomy(rawCmd) {
    const tokens = classifyAnatomy(rawCmd);
    if (!tokens.length) {
      el.anatomyTokens.innerHTML = '<span class="anatomy-empty">Run a command below to inspect its syntax tokens...</span>';
      return;
    }
    el.anatomyTokens.innerHTML = tokens
      .map(
        (t) =>
          `<span class="token-pill token-${t.type}" title="${escapeHtml(t.label)}">${escapeHtml(
            t.text
          )} <small>${escapeHtml(t.label)}</small></span>`
      )
      .join('');
  }

  function renderFlagBreakdown(rawCmd) {
    if (!rawCmd.trim()) return;
    el.breakdownCmdLabel.textContent = rawCmd;
    const cards = buildFlagBreakdown(rawCmd);
    if (!cards.length) {
      el.flagCards.innerHTML = '<div class="empty-state">No tokens to break down.</div>';
      return;
    }
    el.flagCards.innerHTML = cards
      .map(
        (c) => `
      <div class="flag-card">
        <span class="flag-token token-${c.type}">${escapeHtml(c.token)}</span>
        <div class="flag-desc">
          <strong>${escapeHtml(c.title)}</strong>
          <span>${escapeHtml(c.description)}</span>
        </div>
      </div>`
      )
      .join('');
  }

  function renderSafetyInspector(safety) {
    if (!safety || safety.level === 'safe') {
      el.safetyInspector.classList.add('hidden');
      el.safetyInspector.innerHTML = '';
      return;
    }
    el.safetyInspector.classList.remove('hidden');
    el.safetyInspector.innerHTML = `
      <div class="safety-card ${safety.level}">
        <div class="safety-card-head">
          <span class="safety-title">${escapeHtml(safety.title)}</span>
          <button class="btn btn-ghost btn-xs" id="dismiss-safety-btn">Dismiss</button>
        </div>
        <p class="safety-body"><strong>Pattern:</strong> <code>${escapeHtml(safety.pattern)}</code></p>
        <p class="safety-body">${escapeHtml(safety.reason)}</p>
        <div class="safety-safe-alt">
          <div><strong>Safer Alternative:</strong> <code>${escapeHtml(safety.safeAlternative)}</code></div>
          <button class="btn btn-ghost btn-xs copy-safe-btn" data-copy="${escapeHtml(safety.safeAlternative)}">Copy</button>
        </div>
      </div>`;
    el.safetyInspector.querySelector('#dismiss-safety-btn').addEventListener('click', () => {
      el.safetyInspector.classList.add('hidden');
    });
    el.safetyInspector.querySelector('.copy-safe-btn').addEventListener('click', (e) => {
      copyToClipboard(e.currentTarget.dataset.copy, e.currentTarget);
    });
  }

  function formatTerminalOutputHtml(stdout, res) {
    let html = escapeHtml(stdout);
    if (res.grepPattern) {
      try {
        const safePat = res.grepPattern.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
        const re = new RegExp(`(${safePat})`, 'gi');
        html = html.replace(re, '<span class="hl-match">$1</span>');
      } catch (_) {}
    } else if (res.isLs) {
      html = html
        .split('\n')
        .map((line) =>
          line.replace(/(\S+\/)/g, '<span class="hl-dir">$1</span>').replace(/(\.\S+)/g, '<span class="hl-hidden">$1</span>')
        )
        .join('\n');
    }
    return html;
  }

  function appendTerminalEntry(promptSnapshot, rawCmd, result, safety) {
    const entry = document.createElement('div');
    entry.className = 'term-entry';

    const cmdRow = document.createElement('div');
    cmdRow.className = 'term-cmd-line';
    cmdRow.innerHTML = `
      <div class="term-cmd-left">
        <span class="prompt-inline">${escapeHtml(promptSnapshot)}</span>
        <span class="cmd-text">${escapeHtml(rawCmd)}</span>
      </div>
      <button type="button" class="copy-cmd-inline" title="Copy command">Copy</button>
    `;
    cmdRow.querySelector('.copy-cmd-inline').addEventListener('click', (e) => {
      copyToClipboard(rawCmd, e.currentTarget);
    });
    entry.appendChild(cmdRow);

    if (safety && safety.level === 'blocked') {
      const blk = document.createElement('div');
      blk.className = 'term-blocked';
      blk.innerHTML = `<strong>${escapeHtml(safety.title)}</strong><br>${escapeHtml(safety.reason)}<br><em>Try safer alternative:</em> <code>${escapeHtml(safety.safeAlternative)}</code>`;
      entry.appendChild(blk);
    } else if (result.error) {
      const err = document.createElement('pre');
      err.className = 'term-stderr';
      err.textContent = result.error;
      entry.appendChild(err);
    } else if (result.stdout) {
      const out = document.createElement('pre');
      out.className = 'term-stdout';
      out.innerHTML = formatTerminalOutputHtml(result.stdout, result);
      entry.appendChild(out);
    }

    el.terminalOutput.appendChild(entry);
    el.terminalOutput.scrollTop = el.terminalOutput.scrollHeight;
  }

  // --------------------------------------------------------------------------
  // 12. Task Mode Rendering & Structured JSON Grading
  // --------------------------------------------------------------------------
  function getFilteredTasks() {
    if (appState.difficultyFilter === 'All') return TASKS;
    return TASKS.filter((t) => t.difficulty === appState.difficultyFilter);
  }

  function renderTaskControls() {
    const list = getFilteredTasks();
    if (!list.some((t) => t.id === appState.activeTaskId)) {
      appState.activeTaskId = list[0].id;
      appState.hintStep = 0;
    }

    el.taskSelect.innerHTML = list
      .map((t, i) => {
        const done = appState.progress.completed.includes(t.id) ? '✓ ' : '';
        return `<option value="${t.id}" ${t.id === appState.activeTaskId ? 'selected' : ''}>${done}${i + 1}. ${t.title} (${t.difficulty})</option>`;
      })
      .join('');

    const task = TASKS.find((t) => t.id === appState.activeTaskId);
    const isDone = appState.progress.completed.includes(task.id);

    el.taskDiffBadge.textContent = task.difficulty;
    el.taskDiffBadge.className = `badge badge-${task.difficulty.toLowerCase()}`;
    el.taskXpBadge.textContent = `+${task.xp} XP`;
    el.taskStatusPill.textContent = isDone ? 'Completed ✓' : 'Pending';
    el.taskStatusPill.className = `status-pill ${isDone ? 'done' : ''}`;

    el.taskTitle.textContent = task.title;
    el.taskPrompt.textContent = task.prompt;
    el.taskContext.textContent = task.context;

    el.hintBox.classList.add('hidden');
    el.hintBox.innerHTML = '';
    el.taskFeedback.classList.add('hidden');
    el.taskFeedback.innerHTML = '';
    appState.hintStep = 0;
  }

  function evaluateCurrentTask(rawCmd, result) {
    const task = TASKS.find((t) => t.id === appState.activeTaskId);
    if (!task) return;

    const evalRes = task.validate({
      rawCmd,
      normCmd: rawCmd.trim().replace(/\s+/g, ' '),
      result,
      vfs: appState.vfs,
      cwd: appState.cwd
    });

    // Structured JSON grading schema object
    const schemaPayload = {
      taskId: task.id,
      difficulty: task.difficulty,
      passed: evalRes.passed,
      scoreXp: evalRes.passed ? task.xp : 0,
      matchedIntent: evalRes.matchedIntent,
      userCommand: rawCmd,
      explanation: evalRes.explanation,
      saferAlternative: evalRes.saferAlternative || null
    };

    if (evalRes.passed) {
      let bonusText = '';
      if (!appState.progress.completed.includes(task.id)) {
        appState.progress.completed.push(task.id);
        appState.progress.xp += task.xp;
        appState.progress.streak += 1;
        saveProgress();
        updateStatsUI();
        bonusText = ` (+${task.xp} XP · Streak ${appState.progress.streak})`;
        // Refresh select checkmark without wiping feedback
        el.taskStatusPill.textContent = 'Completed ✓';
        el.taskStatusPill.className = 'status-pill done';
        Array.from(el.taskSelect.options).forEach((opt) => {
          if (opt.value === task.id && !opt.textContent.startsWith('✓ ')) {
            opt.textContent = '✓ ' + opt.textContent;
          }
        });
      }

      el.taskFeedback.className = 'feedback-box pass';
      el.taskFeedback.innerHTML = `
        <strong>Task Passed!${bonusText}</strong><br>
        ${escapeHtml(evalRes.explanation)}
        ${evalRes.saferAlternative ? `<br><em>Note:</em> ${escapeHtml(evalRes.saferAlternative)}` : ''}
        <div><span class="schema-toggle" id="toggle-json-schema">Inspect JSON Grading Schema</span></div>
        <pre class="schema-pre hidden" id="json-schema-pre">${escapeHtml(JSON.stringify(schemaPayload, null, 2))}</pre>
      `;
    } else {
      // Only show nudge if user ran a non-trivial attempt related to terminal (not 'clear' or 'help')
      const cmdWord = (splitShellTokens(rawCmd)[0] || '').toLowerCase();
      if (['clear', 'help', 'history', 'pwd'].includes(cmdWord)) return;

      el.taskFeedback.className = 'feedback-box nudge';
      el.taskFeedback.innerHTML = `
        <strong>Not quite yet</strong> — ${escapeHtml(evalRes.explanation)}
        <div><span class="schema-toggle" id="toggle-json-schema">Inspect JSON Grading Schema</span></div>
        <pre class="schema-pre hidden" id="json-schema-pre">${escapeHtml(JSON.stringify(schemaPayload, null, 2))}</pre>
      `;
    }

    el.taskFeedback.classList.remove('hidden');
    const toggle = el.taskFeedback.querySelector('#toggle-json-schema');
    const pre = el.taskFeedback.querySelector('#json-schema-pre');
    if (toggle && pre) {
      toggle.addEventListener('click', () => pre.classList.toggle('hidden'));
    }
  }

  // --------------------------------------------------------------------------
  // 13. Explain / Sandbox Mode Renderer
  // --------------------------------------------------------------------------
  function renderExplainAnalysis(rawQuery) {
    const data = analyzeExplainQuery(rawQuery);
    if (!data) return;

    renderSafetyInspector(data.safety);
    renderAnatomy(data.resolvedCommand);
    renderFlagBreakdown(data.resolvedCommand);

    el.explainOutput.innerHTML = `
      <div class="explain-block">
        ${data.naturalLanguageNote ? `<p class="safety-body"><strong>Intent Match:</strong> ${escapeHtml(data.naturalLanguageNote)}</p>` : ''}
        <div>
          <div class="explain-label">Command &amp; Syntax</div>
          <div class="explain-syntax-box">
            <code>${escapeHtml(data.resolvedCommand)}</code>
            <div style="display:flex;gap:6px;">
              <button type="button" class="btn btn-ghost btn-xs" id="exp-copy-btn">Copy</button>
              <button type="button" class="btn btn-primary btn-xs" id="exp-run-btn">Run in Terminal</button>
            </div>
          </div>
          <div style="font-size:11.5px;color:var(--text-muted);margin-top:4px;">Syntax pattern: <code>${escapeHtml(data.syntax)}</code></div>
        </div>

        <div>
          <div class="explain-label">Simulated Output Preview</div>
          <pre class="explain-sim-pre">${escapeHtml(data.simulatedOutput)}</pre>
        </div>

        <div>
          <div class="explain-label">Edge Cases &amp; Gotchas</div>
          <ul class="edge-list">
            ${data.edgeCases.map((e) => `<li>${escapeHtml(e)}</li>`).join('')}
          </ul>
        </div>

        ${
          data.saferAlternative
            ? `<div class="safety-safe-alt">
                 <div><strong>Safer Alternative:</strong> <code>${escapeHtml(data.saferAlternative)}</code></div>
               </div>`
            : ''
        }

        <div>
          <span class="schema-toggle" id="exp-schema-toggle">Inspect Structured Explain JSON</span>
          <pre class="schema-pre hidden" id="exp-schema-pre">${escapeHtml(JSON.stringify(data, null, 2))}</pre>
        </div>
      </div>
    `;

    el.explainOutput.querySelector('#exp-copy-btn').addEventListener('click', (e) => {
      copyToClipboard(data.resolvedCommand, e.currentTarget);
    });
    el.explainOutput.querySelector('#exp-run-btn').addEventListener('click', () => {
      runTerminalInput(data.resolvedCommand);
      el.terminalInput.focus();
    });
    const tgl = el.explainOutput.querySelector('#exp-schema-toggle');
    const pre = el.explainOutput.querySelector('#exp-schema-pre');
    tgl.addEventListener('click', () => pre.classList.toggle('hidden'));
  }

  // --------------------------------------------------------------------------
  // 14. Tab Autocomplete Engine
  // --------------------------------------------------------------------------
  function getAutocompleteSuggestions(inputVal) {
    const tokens = inputVal.split(/\s+/);
    const hasTrailingSpace = /\s$/.test(inputVal);
    const currentFrag = hasTrailingSpace ? '' : tokens[tokens.length - 1] || '';

    // First token -> suggest commands
    if (tokens.length <= 1 && !hasTrailingSpace) {
      const cmds = Object.keys(CMD_DOCS).concat(['help', 'clear', 'history', 'whoami', 'uname', 'date', 'which', 'man']);
      const unique = Array.from(new Set(cmds)).sort();
      return unique.filter((c) => c.startsWith(currentFrag)).slice(0, 10);
    }

    // Path completion in current/target directory
    const slashIdx = currentFrag.lastIndexOf('/');
    const dirPart = slashIdx >= 0 ? currentFrag.slice(0, slashIdx + 1) : '';
    const filePart = slashIdx >= 0 ? currentFrag.slice(slashIdx + 1) : currentFrag;
    const lookupDir = dirPart ? normalizePath(appState.cwd, dirPart) : appState.cwd;
    const dirNode = resolveNode(appState.vfs, lookupDir);
    if (!dirNode || dirNode.type !== 'dir') return [];

    return Object.keys(dirNode.children)
      .filter((name) => name.startsWith(filePart))
      .sort()
      .map((name) => dirPart + name + (dirNode.children[name].type === 'dir' ? '/' : ''))
      .slice(0, 10);
  }

  function renderAutocompleteHints(val) {
    if (!val.trim()) {
      el.autocompleteBar.innerHTML =
        '<span class="ac-hint">Tip: Type <code>help</code> for supported commands, or press <code>Tab</code> to autocomplete paths.</span>';
      return;
    }
    const matches = getAutocompleteSuggestions(val);
    if (!matches.length) {
      el.autocompleteBar.innerHTML = '<span class="ac-hint">No Tab completion matches.</span>';
      return;
    }
    el.autocompleteBar.innerHTML =
      '<span class="ac-hint">Tab matches:</span>' +
      matches.map((m) => `<button type="button" class="ac-chip" data-fill="${escapeHtml(m)}">${escapeHtml(m)}</button>`).join('');
    el.autocompleteBar.querySelectorAll('.ac-chip').forEach((chip) => {
      chip.addEventListener('click', () => applyAutocomplete(chip.dataset.fill));
    });
  }

  function applyAutocomplete(replacement) {
    const val = el.terminalInput.value;
    const hasTrailingSpace = /\s$/.test(val);
    if (hasTrailingSpace || !val.trim()) {
      el.terminalInput.value = val + replacement;
    } else {
      const parts = val.split(/(\s+)/);
      parts[parts.length - 1] = replacement;
      el.terminalInput.value = parts.join('');
    }
    el.terminalInput.focus();
    renderAutocompleteHints(el.terminalInput.value);
  }

  // --------------------------------------------------------------------------
  // 15. Main Execution Pipeline & Clipboard Helper
  // --------------------------------------------------------------------------
  function copyToClipboard(text, btnEl) {
    if (!text) return;
    navigator.clipboard?.writeText(text).catch(() => {});
    if (btnEl) {
      const old = btnEl.textContent;
      btnEl.textContent = 'Copied!';
      setTimeout(() => (btnEl.textContent = old), 1100);
    }
  }

  function runTerminalInput(rawCmd) {
    const trimmed = rawCmd.trim();
    if (!trimmed) return;

    const promptSnapshot = `student@coach:${formatPromptPath(appState.cwd)}$`;
    appState.history.push(trimmed);
    appState.historyIdx = appState.history.length;
    appState.lastCommand = trimmed;

    renderAnatomy(trimmed);
    renderFlagBreakdown(trimmed);

    const safety = inspectSafety(trimmed);
    renderSafetyInspector(safety);

    if (safety.level === 'blocked') {
      appendTerminalEntry(promptSnapshot, trimmed, { stdout: '' }, safety);
      return;
    }

    const result = executeCommandLine(trimmed, appState);
    if (result.clear) {
      el.terminalOutput.innerHTML = '';
      renderWelcomeBanner();
    } else {
      appendTerminalEntry(promptSnapshot, trimmed, result, safety);
    }

    updatePromptUI();

    // Grade task if in Task Mode
    if (!el.taskModeView.classList.contains('hidden')) {
      evaluateCurrentTask(trimmed, result);
    }
  }

  // --------------------------------------------------------------------------
  // 16. Event Listeners
  // --------------------------------------------------------------------------
  el.terminalForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const val = el.terminalInput.value;
    el.terminalInput.value = '';
    renderAutocompleteHints('');
    runTerminalInput(val);
  });

  el.terminalInput.addEventListener('input', (e) => {
    renderAutocompleteHints(e.target.value);
  });

  el.terminalInput.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (appState.history.length && appState.historyIdx > 0) {
        appState.historyIdx--;
        el.terminalInput.value = appState.history[appState.historyIdx];
        renderAutocompleteHints(el.terminalInput.value);
      }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (appState.historyIdx < appState.history.length - 1) {
        appState.historyIdx++;
        el.terminalInput.value = appState.history[appState.historyIdx];
      } else {
        appState.historyIdx = appState.history.length;
        el.terminalInput.value = '';
      }
      renderAutocompleteHints(el.terminalInput.value);
    } else if (e.key === 'Tab') {
      e.preventDefault();
      const matches = getAutocompleteSuggestions(el.terminalInput.value);
      if (matches.length >= 1) {
        applyAutocomplete(matches[0]);
      }
    } else if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'l') {
      e.preventDefault();
      el.terminalOutput.innerHTML = '';
      renderWelcomeBanner();
    }
  });

  // Focus terminal when clicking output area (unless selecting text)
  el.terminalOutput.addEventListener('click', () => {
    if (!window.getSelection().toString()) {
      el.terminalInput.focus();
    }
  });

  el.clearTermBtn.addEventListener('click', () => {
    el.terminalOutput.innerHTML = '';
    renderWelcomeBanner();
    el.terminalInput.focus();
  });

  el.copyLastBtn.addEventListener('click', () => {
    copyToClipboard(appState.lastCommand, el.copyLastBtn);
  });

  el.resetFsBtn.addEventListener('click', () => {
    appState.vfs = createInitialVFS();
    appState.cwd = INITIAL_CWD;
    appState.prevCwd = INITIAL_CWD;
    updatePromptUI();
    const sys = document.createElement('div');
    sys.className = 'term-sys';
    sys.textContent = '[System] Virtual filesystem reset to clean initial ~/workspace snapshot.';
    el.terminalOutput.appendChild(sys);
    el.terminalOutput.scrollTop = el.terminalOutput.scrollHeight;
  });

  el.resetProgressBtn.addEventListener('click', () => {
    appState.progress = { xp: 0, streak: 0, completed: [] };
    saveProgress();
    updateStatsUI();
    renderTaskControls();
  });

  // Mode Tabs
  el.tabTask.addEventListener('click', () => {
    el.tabTask.classList.add('active');
    el.tabExplain.classList.remove('active');
    el.taskModeView.classList.remove('hidden');
    el.explainModeView.classList.add('hidden');
  });

  el.tabExplain.addEventListener('click', () => {
    el.tabExplain.classList.add('active');
    el.tabTask.classList.remove('active');
    el.explainModeView.classList.remove('hidden');
    el.taskModeView.classList.add('hidden');
    el.explainInput.focus();
  });

  // Difficulty Filters
  el.difficultyFilters.addEventListener('click', (e) => {
    const btn = e.target.closest('.filter-pill');
    if (!btn) return;
    el.difficultyFilters.querySelectorAll('.filter-pill').forEach((p) => p.classList.remove('active'));
    btn.classList.add('active');
    appState.difficultyFilter = btn.dataset.diff;
    renderTaskControls();
  });

  el.taskSelect.addEventListener('change', (e) => {
    appState.activeTaskId = e.target.value;
    renderTaskControls();
  });

  el.prevTaskBtn.addEventListener('click', () => {
    const list = getFilteredTasks();
    const idx = list.findIndex((t) => t.id === appState.activeTaskId);
    appState.activeTaskId = list[(idx - 1 + list.length) % list.length].id;
    renderTaskControls();
  });

  el.nextTaskBtn.addEventListener('click', () => {
    const list = getFilteredTasks();
    const idx = list.findIndex((t) => t.id === appState.activeTaskId);
    appState.activeTaskId = list[(idx + 1) % list.length].id;
    renderTaskControls();
  });

  el.hintBtn.addEventListener('click', () => {
    const task = TASKS.find((t) => t.id === appState.activeTaskId);
    if (!task) return;
    const hintIdx = Math.min(appState.hintStep, task.hints.length - 1);
    el.hintBox.classList.remove('hidden');
    el.hintBox.innerHTML = `<strong>Hint ${hintIdx + 1}:</strong> ${escapeHtml(task.hints[hintIdx])}`;
    if (appState.hintStep < task.hints.length - 1) appState.hintStep++;
  });

  el.solutionBtn.addEventListener('click', () => {
    const task = TASKS.find((t) => t.id === appState.activeTaskId);
    if (!task) return;
    el.hintBox.classList.remove('hidden');
    el.hintBox.innerHTML = `
      <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
        <div><strong>Safe Solution:</strong> <code>${escapeHtml(task.solution)}</code></div>
        <div style="display:flex;gap:6px;">
          <button type="button" class="btn btn-ghost btn-xs" id="copy-sol-btn">Copy</button>
          <button type="button" class="btn btn-primary btn-xs" id="try-sol-btn">Run</button>
        </div>
      </div>`;
    el.hintBox.querySelector('#copy-sol-btn').addEventListener('click', (e) => {
      copyToClipboard(task.solution, e.currentTarget);
    });
    el.hintBox.querySelector('#try-sol-btn').addEventListener('click', () => {
      runTerminalInput(task.solution);
    });
  });

  // Explain Mode Form & Presets
  el.explainForm.addEventListener('submit', (e) => {
    e.preventDefault();
    renderExplainAnalysis(el.explainInput.value);
  });

  el.explainPresets.addEventListener('click', (e) => {
    const chip = e.target.closest('.chip');
    if (!chip) return;
    el.explainInput.value = chip.dataset.query;
    renderExplainAnalysis(chip.dataset.query);
  });

  // --------------------------------------------------------------------------
  // 17. Initial Boot
  // --------------------------------------------------------------------------
  updateStatsUI();
  updatePromptUI();
  renderWelcomeBanner();
  renderTaskControls();
})();