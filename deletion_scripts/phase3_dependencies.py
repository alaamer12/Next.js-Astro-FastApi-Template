import json
import subprocess
import os

def run_command(command):
    print(f"Running: {command}")
    res = subprocess.run(command, shell=True, capture_output=True, text=True)
    if res.returncode != 0:
        print(f"Error: {res.stderr}")
    print(res.stdout)

def remove_deps(file_path, dependencies):
    print(f"Processing {file_path}...")
    if not os.path.exists(file_path):
        print(f"File not found: {file_path}")
        return

    with open(file_path, 'r', encoding='utf-8') as f:
        data = json.load(f)
    
    changed = False
    for dep in dependencies:
        if 'dependencies' in data and dep in data['dependencies']:
            print(f"Removing {dep} from dependencies")
            del data['dependencies'][dep]
            changed = True
        elif 'devDependencies' in data and dep in data['devDependencies']:
            print(f"Removing {dep} from devDependencies")
            del data['devDependencies'][dep]
            changed = True
        else:
            print(f"Dependency {dep} not found")

    if changed:
        with open(file_path, 'w', encoding='utf-8') as f:
            json.dump(data, f, indent=2)
            f.write('\n')
        print(f"Updated {file_path}")
    else:
        print(f"No changes for {file_path}")

def main():
    print("--- Phase 3: Update Dependencies ---")
    
    # apps/web/package.json
    web_pkg = "apps/web/package.json"
    web_deps = [
        "@edge-csrf/nextjs",
        "@marsidev/react-turnstile",
        "@makerkit/data-loader-supabase-core",
        "@makerkit/data-loader-supabase-nextjs"
    ]
    remove_deps(web_pkg, web_deps)
    
    # packages/ui/package.json
    ui_pkg = "packages/ui/package.json"
    ui_deps = [
        "cmdk",
        "input-otp"
    ]
    remove_deps(ui_pkg, ui_deps)
    
    print("Running bun install...")
    run_command("bun install")
    
    print("Committing changes...")
    # Add files explicitly
    run_command("git add apps/web/package.json packages/ui/package.json")
    # Add lockfile (check generic)
    run_command("git add bun.lock bun.lockb") 
    
    run_command('git commit -m "chore: remove unused dependencies for MVP"')

if __name__ == "__main__":
    main()
