import subprocess
import datetime
import sys
import os

def run_command(command, ignore_error=False):
    print(f"Running: {command}")
    result = subprocess.run(command, shell=True, capture_output=True, text=True)
    if result.returncode != 0:
        print(f"Error output: {result.stderr}")
        if not ignore_error:
            print("Command failed. Exiting.")
            sys.exit(1)
    print(result.stdout)
    return result

def main():
    date_str = datetime.datetime.now().strftime("%Y%m%d")
    backup_branch = f"backup/pre-deletion-{date_str}"
    
    print(f"--- Phase 1: Backup (Date: {date_str}) ---")
    
    # Current branch
    res = run_command("git branch --show-current")
    current_branch = res.stdout.strip()
    print(f"Current branch: {current_branch}")

    # 1. Create backup branch
    print(f"Creating backup branch: {backup_branch}")
    # Check if branch exists
    res = run_command(f"git rev-parse --verify {backup_branch}", ignore_error=True)
    if res.returncode == 0:
         print(f"Branch {backup_branch} already exists.")
    else:
        run_command(f"git checkout -b {backup_branch}")
        
    # Push backup (optional, allowing failure if no remote)
    print("Pushing backup branch...")
    run_command(f"git push origin {backup_branch}", ignore_error=True)
    
    # 2. Checkout main (or stay if not exists, but plan says main)
    print("Checking out main...")
    res = run_command("git checkout main", ignore_error=True)
    if res.returncode != 0:
        print("Could not checkout main. Using current branch as base for feature branch.")
        run_command(f"git checkout {current_branch}")
    
    # 3. Create feature branch
    feature_branch = "feature/mvp-cleanup"
    print(f"Creating feature branch: {feature_branch}")
    res = run_command(f"git rev-parse --verify {feature_branch}", ignore_error=True)
    if res.returncode == 0:
        print(f"Branch {feature_branch} already exists. Checking out.")
        run_command(f"git checkout {feature_branch}")
    else:
        run_command(f"git checkout -b {feature_branch}")

    print("Phase 1 Complete.")

if __name__ == "__main__":
    main()
