import subprocess
import os
import shutil

def run_command(command):
    print(f"Running: {command}")
    res = subprocess.run(command, shell=True, capture_output=True, text=True)
    if res.returncode != 0:
        print(f"Error executing '{command}': {res.stderr}")
    else:
        print(f"Success: {res.stdout.strip()}")

def delete_path(path):
    if os.path.exists(path):
        print(f"Deleting: {path}")
        try:
            if os.path.isdir(path):
                shutil.rmtree(path)
            else:
                os.remove(path)
            print(f"Deleted {path}")
        except Exception as e:
            print(f"Failed to delete {path}: {e}")
    else:
        print(f"Path not found (skipping): {path}")

def stash_changes(message):
    print(f"Stashing with message: {message}")
    run_command("git add -A")
    run_command(f'git stash push -m "{message}" --keep-index')

def step_2_1():
    print("--- 2.1 E2E Testing Cleanup ---")
    delete_path("apps/e2e-web")
    stash_changes("Cleanup: Removed E2E testing infrastructure (apps/e2e-web) - Not needed for MVP")

def step_2_2():
    print("--- 2.2 Marketing & Legal Cleanup ---")
    delete_path("apps/web/app/(marketing)")
    delete_path("packages/ui/src/makerkit/marketing")
    stash_changes("Cleanup: Removed Marketing pages and specialized marketing UI components")

def step_2_3():
    print("--- 2.3 Supabase Infrastructure Cleanup ---")
    delete_path("apps/web/supabase")
    stash_changes("Cleanup: Removed Supabase infrastructure - Project moved to FastAPI backend")

def step_2_4():
    print("--- 2.4 Authentication & Session Cleanup ---")
    paths = [
        "apps/web/app/auth/callback",
        "apps/web/app/auth/confirm",
        "apps/web/app/auth/verify",
        "packages/features/auth/src/captcha",
        "packages/features/auth/src/components/oauth-providers.tsx",
        "packages/features/auth/src/components/magic-link-sign-in.tsx",
        "packages/features/auth/src/components/mfa-challenge.tsx",
        "packages/features/auth/src/components/mfa-setup.tsx",
        "packages/features/auth/src/components/email-verification-notice.tsx"
    ]
    
    for p in paths:
        delete_path(p)
    
    stash_changes("Cleanup: Removed OAuth callbacks, MFA, Magic Links, and CAPTCHA - Focusing on Email/Password")

def step_2_5():
    print("--- 2.5 UI Component Simplification (Shadcn) ---")
    base = "packages/ui/src/shadcn"
    files = [
        "accordion.tsx", "calendar.tsx", "command.tsx", "navigation-menu.tsx",
        "breadcrumb.tsx", "collapsible.tsx", "scroll-area.tsx", "skeleton.tsx",
        "switch.tsx", "textarea.tsx", "input-otp.tsx"
    ]
    for f in files:
        delete_path(os.path.join(base, f))
    stash_changes("Cleanup: Removed unused Shadcn components (Accordion, Calendar, etc.) to reduce bundle size")

def step_2_6():
    print("--- 2.6 UI Component Simplification (Makerkit) ---")
    base = "packages/ui/src/makerkit"
    files = [
        "cookie-banner.tsx", "language-selector.tsx", "version-updater.tsx",
        "multi-step-form.tsx", "stepper.tsx", "app-breadcrumbs.tsx", "sidebar.tsx"
    ]
    for f in files:
        delete_path(os.path.join(base, f))
    stash_changes("Cleanup: Removed internal Makerkit layout components (Cookie Banner, Stepper, Sidebar) - Admin moved to Astro")

def step_2_7():
    print("--- 2.7 Internationalization Cleanup ---")
    # DELETION.md says `../../../i18n/src/locales` assuming from makerkit dir
    # we use absolute path relative to root
    base = "packages/i18n/src/locales"
    
    # Check actual path
    if os.path.exists(base):
        # delete ar, de, es, fr, it
        for lang in ["ar", "de", "es", "fr", "it"]:
            delete_path(os.path.join(base, lang))
    else:
        print(f"Warning: i18n path {base} not found.")
        
    stash_changes("Cleanup: Removed non-English localization files - Arabic/European languages to be restored later")

def main():
    print("Starting Phase 2 Deletion...")
    step_2_1()
    step_2_2()
    step_2_3()
    step_2_4()
    step_2_5()
    step_2_6()
    step_2_7()
    print("Phase 2 Deletion Complete.")

if __name__ == "__main__":
    main()
