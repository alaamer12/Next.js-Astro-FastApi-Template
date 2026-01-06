import subprocess

def run_command(command):
    print(f"Running: {command}")
    subprocess.run(command, shell=True)

def main():
    print("--- Phase 6: Final Stash & Review ---")
    
    # 1. Add all changes
    run_command("git add -A")
    
    # 2. Comprehensive Stash
    print("Creating comprehensive stash...")
    run_command('git stash push -m "Deleted features for MVP - recoverable" --keep-index')
    # Note: --keep-index leaves the changes in the *index* (staged).
    
    # 3. Commit
    print("Committing all changes...")
    run_command('git commit -m "fix: resolve broken imports and finalize deletions for MVP"')
    
    # 4. Push
    print("Pushing to remote...")
    run_command("git push origin feature/mvp-cleanup")
    
    print("Phase 6 Complete. Project is cleaned.")

if __name__ == "__main__":
    main()
