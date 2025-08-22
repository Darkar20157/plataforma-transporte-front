import { HttpErrorResponse } from '@angular/common/http';
import { Component, signal, ViewChild } from '@angular/core';
import { ConfirmationService, MenuItem, MessageService } from 'primeng/api';
import { TableLazyLoadEvent } from 'primeng/table';


import { User } from '../../interfaces/user.interface';
import { Page } from '../../../../shared/models/page.interface';

import { UsersService } from '../users.service';
import { Response } from '../../../../shared/models/response.interface';

import { ThirdPartyService } from '../../../third-party/shared/services/third-party.service';
import { DatatableComponent } from '../../shared/components/datatable/datatable.component';
import { DialogAddComponent } from '../../shared/components/dialog/dialog-add/dialog-add.component';
import { DialogEditComponent } from '../../shared/components/dialog/dialog-edit/dialog-edit.component';
import { DialogViewComponent } from '../../shared/components/dialog/dialog-view/dialog-view.component';
import { ThirdPartyDocument } from '../../../third-party/interfaces/third-party-document.interfaces';
import { ThirdParty } from '../../../third-party/interfaces/third-party.interfaces';
import { DocumentType } from '../../../third-party/interfaces/enums/DocumentType';

@Component({
  selector: 'app-users',
  standalone: false,
  templateUrl: './users.component.html',
  styleUrl: './users.component.scss'
})
export class UsersComponent {
  constructor(
    private usersService: UsersService,
    private thirdPartyService: ThirdPartyService,
    private messageService: MessageService,
    private confirmationService: ConfirmationService,
  ) { }

  @ViewChild(DatatableComponent) dataTableComponent!: DatatableComponent;

  @ViewChild(DialogAddComponent) dialogAddComponent!: DialogAddComponent;

  @ViewChild(DialogEditComponent) dialogEditComponent!: DialogEditComponent;

  @ViewChild(DialogViewComponent) dialogViewComponent!: DialogViewComponent;

  selectedDocumentType: string = '';

  lastLazyLoadEvent!: TableLazyLoadEvent;

  selectedUser = signal<any | undefined>(undefined);

  selectedTypeThirdParty = signal<number>(0);

  existThirdPartyId: number = 0

  dataToView = signal<any>(null);

  pathAvatar = signal<string>("")

  users: User[] = new Array();
  totalRecords: number = 0;
  loading: boolean = false;

  user: User = {
    id: null,
    state: false,
    username: '',
    password_hash: '',
    role: null,
    third_party_user: { id: 0 } as ThirdParty,
  };

  datatableField = signal<any[]>(
    [
      { name: "Perfil", valueFather: "third_party_user", value: "complete", image: true },
      { name: "Nombre Usuario", value: "username" },
      { name: "Rol", value: "role" },
      { name: "Estado", valueFather: "third_party_user", value: "state" },
    ]
  );

  activityUser = signal<MenuItem[]>(
    [
      {
        icon: 'pi pi-pencil',
        command: () => { this.onEdit(); }
      },
      {
        icon: 'pi pi-eye',
        command: () => { this.onView(); }
      },
      {
        icon: 'pi pi-trash',
        command: () => { this.onDelete(); }
      }
    ]
  )

  fields = signal<any[]>([
    {
      label: 'Nombre Usuario', selector: "username", type: 'input', typeInput: '', keyFilter: '',
      responsive: 'col-12 col-sm-6 col-md-6', required: true, tooltip: 'Ingrese el nombre de usuario',
    },
    {
      label: 'Rol', selector: "role", type: 'select', typeInput: '', responsive: 'col-12 col-sm-6 col-md-6', required: true, options: [
        { label: "Usuario", value: "ADMIN" },
        { label: "Empleado", value: "EMPLOYEE" },
        { label: "Conductor", value: "DRIVER" },
      ],
      tooltip: 'Seleccione el tipo de documento',
    },
    {
      label: 'Contraseña', selector: "password", type: 'password', typeInput: 'text', keyFilter: '',
      responsive: 'col-12 col-sm-6 col-md-6', required: false, tooltip: 'Ingrese una contraseña nueva', blurEvent: true
    },
    {
      label: 'Confirmar Contraseña', selector: "password_confirm", type: 'password', typeInput: 'text', keyFilter: '',
      responsive: 'col-12 col-sm-6 col-md-6', required: false, tooltip: 'Ingrese el primer nombre', blurEvent: true
    },
    {
      label: 'Tipo de documento', selector: "type_document", type: 'select', typeInput: '', responsive: 'col-12 col-sm-4 col-md-4', required: true, options: [
        { label: "Cedula de Ciudadania", value: "Cedula de Ciudadania" },
        { label: "NIT", value: "NIT" },
        { label: "Pasaporte", value: "Pasaporte" },
      ],
      tooltip: 'Seleccione el tipo de documento',
    },
    {
      label: 'Identificación', selector: "document_nro", type: 'input', typeInput: '9999999999', keyFilter: 'num',
      responsive: 'col-12 col-sm-8 col-md-4', required: true, tooltip: 'Ingrese el numero de identificación', showField: () => this.selectedDocumentType !== 'NIT',
      blurEvent: true,
    },
    {
      label: '# NIT', selector: "document_nro", type: 'input', typeInput: 'text', keyFilter: 'num', mask: "999999999",
      responsive: 'col-10 col-sm-6 col-md-6', required: true, tooltip: 'Ingrese el numero de identificación del NIT', showField: () => this.selectedDocumentType === 'NIT',
      blurEvent: true
    },
    {
      label: 'DV', selector: "verification_digit", type: 'input', typeInput: '', keyFilter: 'num', mask: "9",
      responsive: 'col-2 col-sm-2 col-md-2', required: true, tooltip: 'Ingrese el numero de identificación del NIT', showField: () => this.selectedDocumentType === 'NIT'
    },
    {
      label: 'Primer Nombre', selector: "first_name", type: 'input', typeInput: 'text', keyFilter: '',
      responsive: 'col-12 col-sm-6 col-md-4', required: true, tooltip: 'Ingrese el primer nombre', showField: () => this.selectedDocumentType !== 'NIT'
    },
    {
      label: 'Segundo Nombre', selector: "second_name", type: 'input', typeInput: 'text', keyFilter: '',
      responsive: 'col-12 col-sm-6 col-md-4', required: false, tooltip: 'Ingrese el segundo nombre', showField: () => this.selectedDocumentType !== 'NIT'
    },
    {
      label: 'Primer Apellido', selector: "last_name", type: 'input', typeInput: 'text', keyFilter: '',
      responsive: 'col-12 col-sm-6 col-md-4', required: true, tooltip: 'Ingrese el primer apellido', showField: () => this.selectedDocumentType !== 'NIT'
    },
    {
      label: 'Segundo Apellido', selector: "second_last_name", type: 'input', typeInput: 'text', keyFilter: '',
      responsive: 'col-12 col-sm-6 col-md-4', required: false, tooltip: 'Ingrese el segundo apellido', showField: () => this.selectedDocumentType !== 'NIT'
    },
    {
      label: 'Razón Social', selector: "business_name", type: 'input', typeInput: 'text', keyFilter: '',
      responsive: 'col-12 col-sm-6 col-md-6', required: true, tooltip: 'Ingrese la razón social', showField: () => this.selectedDocumentType === 'NIT'
    },
    {
      label: 'Dirección', selector: "address", type: 'input', typeInput: '', keyFilter: '',
      responsive: 'col-12 col-sm-6 col-md-6', required: true, tooltip: 'Ingrese la dirección de residencia'
    },
    {
      label: 'Correo Electronico', selector: "email", type: 'input', typeInput: 'email', keyFilter: '',
      responsive: 'col-12 col-sm-6 col-md-6', required: true, tooltip: 'Ingrese el correo electronico', blurEvent: true
    },
    {
      label: 'Celular', selector: "phone", type: 'inputmask', typeInput: '', keyFilter: '',
      responsive: 'col-12 col-sm-6 col-md-4', required: true, mask: "9999999999", tooltip: 'Ingrese el numero de celular (+57 COP)'
    },
    {
      label: 'Estado', selector: "state", type: 'togglebutton', typeInput: 'text', keyFilter: '',
      responsive: 'col-12 col-sm-6 col-md-4', required: true, tooltip: 'Activa o desactiva el estado que le daras al usuario'
    },
  ]);

  dataView: any = [
    {
      index: 1,
      selector: 'complete',
      selectors: [
        {
          name: 'Nombre Usuario',
          selector: 'username',
        },
        {
          name: 'Rol',
          selector: 'role',
        },
        {
          name: 'Identificación',
          selector: 'document_nro',
        },
        {
          name: 'Numero de verificación',
          selector: 'verification_digit',
        },
        {
          name: 'Primer Nombre',
          selector: 'first_name',
        },
        {
          name: 'Segundo Nombre',
          selector: 'second_name',
        },
        {
          name: 'Primer Apellido',
          selector: 'last_name',
        },
        {
          name: 'Segundo Apellido',
          selector: 'second_last_name',
        },
        {
          name: 'Razon social',
          selector: 'business_name',
        },
        {
          name: 'Dirección',
          selector: 'address',
        },
        {
          name: 'Correo Electronico',
          selector: 'email',
        },
        {
          name: 'Categoria Sector',
          selector: 'category_sector',
        },
        {
          name: 'Celular',
          selector: 'phone',
        },
      ]
    }
  ];

  ngOnInit() {
  }

  loadUsers(event: TableLazyLoadEvent) {
    if (event) {
      this.lastLazyLoadEvent = event;
    }
    const e = event || this.lastLazyLoadEvent || { first: 0, rows: 5, globalFilter: '' };
    const page = e.first ? e.first / (e.rows || 5) : 0;
    const size = e.rows || 5;
    let search = e.globalFilter || "";
    if (Array.isArray(search)) {
      search = search.join(" ");
    }
    this.loading = true;
    this.usersService.getAll(page, size, search).subscribe({
      next: (res: Response<Page<User>>) => {
        this.loading = false;
        const { data } = res;
        this.users = data.content;
        this.totalRecords = data.total_elements;
      },
      error: (err: HttpErrorResponse) => {
        this.messageService.add({
          severity: 'error', summary: 'Los usuarios no fueron cargados', detail: "Error: " + err.name
        })
        this.loading = false
      },
    });
  }

  edit(userId: number) {
    this.dialogEditComponent.open();
    if (userId > 0) {
      this.usersService.getById(userId).subscribe({
        next: (res: Response<User>) => {
          const { data } = res;
          const { third_party_user, ...rest } = data;

          const avatar = third_party_user?.third_party_document
            .find((x: ThirdPartyDocument) => x.document_type === "AVATAR");

          if (avatar) {
            const path = avatar?.url + "." + avatar?.file_type;
            this.pathAvatar.set(path ?? "");
          }

          this.selectedTypeThirdParty.set(rest.id ?? 0);
          const flatUser = {
            ...rest,
            ...third_party_user,
          };
          this.selectedUser.set(flatUser);
          this.onEdit();
        }
      })
    }
  }

  view(userId: number) {
    this.dialogViewComponent.open();
    if (userId > 0) {
      this.usersService.getById(userId).subscribe({
        next: (res: Response<User>) => {
          const { data } = res;
          const { third_party_user } = data;

          const avatar = third_party_user?.third_party_document
            .find((x: ThirdPartyDocument) => x.document_type === "AVATAR");

          if (avatar) {
            const path = avatar?.url + "." + avatar?.file_type;
            this.pathAvatar.set(path ?? "");
          }

          this.dataToView.set(data);
          this.onView();
        }
      })
    }
  }

  delete(userId: number) {
    this.confirmationService.confirm({
      message: '¿Estás seguro de que deseas eliminar este usuario?',
      header: 'Confirmar',
      icon: 'pi pi-exclamation-triangle',
      acceptLabel: 'Sí',
      rejectLabel: 'No',
      accept: () => {
        this.usersService.delete(userId).subscribe({
          next: () => {
            this.messageService.add({
              severity: 'success',
              summary: 'Usuario eliminado',
              detail: 'El usuario fue eliminado exitosamente.'
            });
            this.loadUsers(this.lastLazyLoadEvent);
          },
          error: (err: HttpErrorResponse) => {
            this.messageService.add({
              severity: 'error',
              summary: 'Error al eliminar',
              detail: 'No se pudo eliminar el usuario: ' + err.message
            });
          }
        });
      },
      reject: () => {
        return
      }
    });
  }

  open() {
    this.dialogAddComponent.open();
  }

  onEdit() {
    if (!this.selectedUser) return;
    this.dialogEditComponent.open();
  }

  onView() {
    if (!this.dataToView) return;
    const { third_party_user, ...rest } = this.dataToView();
    const flatUser = {
      ...rest,
      ...third_party_user,
    };
    this.dataToView.set(flatUser);
    this.dialogViewComponent.open();
  }

  onDelete() {
    console.log("Delete command");
  }

  handleUploadFile({ id, file }: { id: number, file: any }) {
    if (!file) {
      alert('Selecciona un archivo primero');
      return;
    }

    const formData = new FormData();
    formData.append('file', file);
    formData.append('type', DocumentType.AVATAR);

    this.thirdPartyService.upload(id, formData).subscribe({
      next: (res => {
        if (res.success) {
          this.messageService.add({
            severity: 'success', summary: 'El avatar fue actualizado', detail: "El avatar fue editado exitosamente!"
          });
          const path = res.data?.path;
          this.pathAvatar.set(path);
        }
      }),
      error: (err) => {
        this.messageService.add({
          severity: 'error', summary: 'Avatar no fue editado', detail: "Error: " + err.name
        })
      }
    })
  }

  handleTypeDocumentChange(value: string) {
    this.selectedDocumentType = value;
  }

  handleFormSubmit({ values, resetForm, closeDialog }:
    {
      values: any, resetForm: () => void, closeDialog: () => void
    }) {
    const { state, username, role, password, password_confirm, ...thirdPartyData } = values;
    const newUser: User = {
      id: null,
      state: state,
      username: username,
      password_hash: password,
      role: role,
      third_party_user: {
        ...this.user.third_party_user,
        ...thirdPartyData,
        state: state
      },
    }
    if (this.existThirdPartyId != 0 && newUser.third_party_user) {
      newUser.third_party_user.id = this.existThirdPartyId;
    }

    this.usersService.save(newUser).subscribe({
      next: (res: Response<User>) => {
        this.messageService.add({
          severity: 'success', summary: 'Usuario guardado', detail: "El usuario fue guardado exitosamente!"
        });
        this.existThirdPartyId = 0;
        resetForm();
        closeDialog();
        this.loadUsers(this.lastLazyLoadEvent);
      },
      error: (err) => {
        this.messageService.add({
          severity: 'error', summary: 'Usuario no fue guardado', detail: "Error: " + err.error?.message || err.name
        })
        this.loading = false;
      }
    })
  }

  handleFormEditSubmit({ id, values, resetForm, closeDialog }:
    { id: number, values: any, resetForm: () => void, closeDialog: () => void }) {
    const { state, username, role, password, password_confirm, ...thirdPartyData } = values;
    const userEdited: User = {
      id: null,
      state: state,
      username: username,
      password_hash: password,
      role: role,
      third_party_user: {
        ...this.user.third_party_user,
        ...thirdPartyData,
        state: state
      },
    }
    this.usersService.update(id, userEdited).subscribe({
      next: (res: Response<User>) => {
        this.messageService.add({
          severity: 'success', summary: 'Usuario editado', detail: "El usuario fue editado exitosamente!"
        });
        this.existThirdPartyId = 0;
        resetForm();
        closeDialog();
        this.loadUsers(this.lastLazyLoadEvent);
      },
      error: (err) => {
        this.messageService.add({
          severity: 'error', summary: 'Usuario no fue editado', detail: "Error: " + err.error?.message || err.name
        })
        this.loading = false;
      }
    })

  }

  handleFieldAddBlur({ selector, value, id }: { selector: string, value: string, id: number }) {
    if (selector === 'document_nro') {
      const typeDocument = this.dialogAddComponent.form?.get('type_document')?.value;
      if (!typeDocument) return;
      this.thirdPartyService.getByDocument(typeDocument, value).subscribe({
        next: (exist: Response<ThirdParty>) => {
          if (exist?.data) {
            if (exist?.data.user != null) {
              this.messageService.add({
                severity: 'warn',
                summary: 'Documento existente',
                detail: `Ya existe un usuario con tipo ${typeDocument} y documento ${value.trim()}`
              });
              this.dialogAddComponent.form.get(selector)?.setErrors({ exists: true });
            }
            if (exist?.data?.user == null) {
              this.messageService.add({
                severity: 'info',
                summary: 'Documento existente',
                detail: `Ya hay un tercero con tipo ${typeDocument} y documento ${value.trim()}, se leeran los valores`
              });
              const { id, user, ...thirdPartyData } = exist.data;
              this.existThirdPartyId = id
              this.dialogAddComponent.preloadData = thirdPartyData;
            }
          }
        }
      });
    }
    if (selector === 'email') {
      this.thirdPartyService.getByEmail(value.trim()).subscribe({
        next: (exist: Response<ThirdParty>) => {
          if (exist?.data) {
            this.messageService.add({
              severity: 'warn',
              summary: 'Correo existente',
              detail: `El correo '${value.trim()}' ya está en uso`
            });
            this.dialogAddComponent.form.get(selector)?.setErrors({ exists: true });
          }
        }
      });
    }
  }

  handleFieldEditBlur({ selector, value, id }: { selector: string, value: string, id: number }) {
    if (selector === 'document_nro') {
      const typeDocument = this.dialogEditComponent.form?.get('type_document')?.value;

      if (!typeDocument) return;

      this.thirdPartyService.getByDocument(typeDocument, value).subscribe({
        next: (exist: Response<ThirdParty>) => {
          if (exist?.data && exist.data.id != id) {
            this.messageService.add({
              severity: 'warn',
              summary: 'Documento existente',
              detail: `Ya existe un usuario con tipo ${typeDocument} y documento ${value.trim()}`
            });
            this.dialogEditComponent.form.get(selector)?.setErrors({ exists: true });
          }
        }
      })
    }
    if (selector === 'email') {
      this.thirdPartyService.getByEmail(value.trim()).subscribe({
        next: (exist: Response<ThirdParty>) => {
          if (exist?.data && exist.data.id != id) {
            this.messageService.add({
              severity: 'warn',
              summary: 'Correo existente',
              detail: `El correo '${value.trim()}' ya está en uso`
            });
            this.dialogEditComponent.form.get(selector)?.setErrors({ exists: true });
          }
        }
      });
    }
  }

  onExport() {
    this.dataTableComponent.exportToCSV();
  }
}
