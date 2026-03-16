import { Injectable } from "@angular/core";
import { MatDialog } from "@angular/material/dialog";
import { ConfirmationComponent } from "src/app/core/modals/confirmation/confirmation.component";
import { FeedbackComponent } from "src/app/core/modals/feedback/feedback.component";


@Injectable({
  providedIn: 'root',
})
export class modalService {
  constructor(
    private dialog: MatDialog,
  ) { }


  /**
   * Opens a feedback modal dialog displaying a message and an icon.
   * @param message - The feedback message to display in the modal.
   * @param icon - The icon to display alongside the message.
   * @returns A reference to the opened dialog.
   */
  openFeedbackModal(message: string, icon: string) {
    const dialogRef = this.dialog.open(FeedbackComponent, {
      data: {
        message: message,
        icon: icon,
      },
      panelClass: 'modal-sm',
      autoFocus: false,
      restoreFocus: false
    });
    return dialogRef;
  }

  /**
   * Opens a confirmation modal dialog displaying a message and an icon.
   * @param message - The feedback message to display in the modal.
   * @param icon - The icon to display alongside the message.
   * @returns A reference to the opened dialog.
   */
  openConfirmationModal(message: string) {
    let dialogRef = this.dialog.open(ConfirmationComponent, {
      data: {
        message: message,
        icon: 'fa-light fa-circle-exclamation text-primary',
      },
      panelClass: 'modal-sm',
      autoFocus: false,
      restoreFocus: false
    });

    return dialogRef;
  }


}
