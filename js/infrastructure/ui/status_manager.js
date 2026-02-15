/**
 * UI Component: Status Manager
 * Manages progress icons and feedback area.
 */

export class StatusManager {
    constructor() {
        this.statusIcons = {
            upload: document.getElementById('status-upload'),
            parse: document.getElementById('status-parse'),
            extract: document.getElementById('status-extract'),
            done: document.getElementById('status-done'),
        };
        this.feedbackArea = document.getElementById('extraction-feedback');
    }

    updateStatus(step, state) {
        const icon = this.statusIcons[step];
        if (!icon) return;
        icon.classList.remove('active', 'done');
        if (state === 'active') icon.classList.add('active');
        if (state === 'done') icon.classList.add('done');
    }

    clearStatus() {
        Object.keys(this.statusIcons).forEach(key => {
            if (this.statusIcons[key]) {
                this.statusIcons[key].classList.remove('active', 'done');
            }
        });
        if (this.feedbackArea) this.feedbackArea.style.display = 'none';
    }

    showFeedback() {
        if (this.feedbackArea) {
            this.feedbackArea.style.display = 'block';
            this.feedbackArea.style.animation = 'fadeIn 0.4s ease forwards';
        }
    }
}
