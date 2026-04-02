import { Injectable } from '@angular/core';
import Swal, { SweetAlertIcon } from 'sweetalert2';

@Injectable({ providedIn: 'root' })
export class AlertService {

  success(message: string, title = 'Success') {
    return Swal.fire({
      icon: 'success',
      title,
      text: message,
      timer: 2000,
      showConfirmButton: false,
    });
  }

  error(message: string, title = 'Error') {
    return Swal.fire({
      icon: 'error',
      title,
      text: message,
    });
  }

  warning(message: string, title = 'Warning') {
    return Swal.fire({
      icon: 'warning',
      title,
      text: message,
    });
  }

  confirm(message: string, title = 'Are you sure?') {
    return Swal.fire({
      icon: 'question',
      title,
      text: message,
      showCancelButton: true,
      confirmButtonText: 'Yes',
      cancelButtonText: 'Cancel',
    });
  }

  toast(message: string, icon: SweetAlertIcon = 'success') {
    return Swal.mixin({
      toast: true,
      position: 'top-end',
      showConfirmButton: false,
      timer: 3000,
      timerProgressBar: true,
    }).fire({ icon, title: message });
  }
}
