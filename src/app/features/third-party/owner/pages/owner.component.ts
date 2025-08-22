import { Component, signal, ViewChild } from '@angular/core';
import { HttpErrorResponse } from '@angular/common/http';

import { MenuItem, MessageService, ConfirmationService } from 'primeng/api';
import { TableLazyLoadEvent } from 'primeng/table';

import { DocumentType } from '../../interfaces/enums/DocumentType';
import { Owner } from '../interfaces/owner.interface';
import { Response } from '../../../../shared/models/response.interface'
import { Page } from '../../../../shared/models/page.interface';
import { ThirdParty } from '../../interfaces/third-party.interfaces';

import { OwnerService } from '../owner.service';
import { DatatableComponent } from '../../shared/components/datatable/datatable.component';
import { DialogAddComponent } from '../../shared/components/dialog/dialog-add/dialog-add.component';
import { ThirdPartyService } from '../../shared/services/third-party.service';
import { DialogEditComponent } from '../../shared/components/dialog/dialog-edit/dialog-edit.component';
import { DialogViewComponent } from '../../shared/components/dialog/dialog-view/dialog-view.component';
import { ThirdPartyDocument } from '../../interfaces/third-party-document.interfaces';
import { DialogDocumentComponent } from '../../shared/components/dialog/dialog-document/dialog-document.component';

@Component({
  selector: 'app-owner',
  standalone: false,
  templateUrl: './owner.component.html',
  styleUrl: './owner.component.scss'
})
export class OwnerComponent {
  constructor(
    private ownerService: OwnerService,
    private thirdPartyService: ThirdPartyService,
    private messageService: MessageService,
    private confirmationService: ConfirmationService,

  ) { }

  @ViewChild(DatatableComponent) dataTableComponent!: DatatableComponent;

  @ViewChild(DialogAddComponent) dialogAddComponent!: DialogAddComponent;

  @ViewChild(DialogEditComponent) dialogEditComponent!: DialogEditComponent;

  @ViewChild(DialogViewComponent) dialogViewComponent!: DialogViewComponent;

  @ViewChild(DialogDocumentComponent) dialogDocumentComponent!: DialogDocumentComponent;

  selectedDocumentType: string = '';

  lastLazyLoadEvent!: TableLazyLoadEvent;

  selectedOwner = signal<any | undefined>(undefined);

  selectedOwnerByDocument = signal<ThirdPartyDocument[] | []>([]);

  selectedTypeThirdParty = signal<number>(0);

  existThirdPartyId: number = 0

  dataToView = signal<any>(null);

  pathAvatar = signal<string>("")

  owners: Owner[] = new Array();
  totalRecords: number = 0;
  loading: boolean = false;

  owner: Owner = {
    id: null,
    state: false,
    third_party_owner: { id: 0 } as ThirdParty,
  };

  datatableField = signal<any[]>(
    [
      { name: "Perfil", valueFather: "third_party_owner", value: "complete", image: true },
      { name: "Identificación", valueFather: "third_party_owner", value: "document_nro" },
      { name: "Celular", valueFather: "third_party_owner", value: "phone" },
      { name: "Correo Electronico", valueFather: "third_party_owner", value: "email" },
      { name: "Estado", valueFather: "third_party_owner", value: "state" },
      { name: 'Documentos', valueFather: "third_party_owner", value: 'third_party_document', maxDocuments: 5}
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
      },
      {
        icon: 'pi pi-file-arrow-up',
        command: () => { }
      }
    ]
  )

  fields = signal<any[]>([
    {
      label: 'Tipo de documento', selector: "type_document", type: 'select', typeInput: '', responsive: 'col-12 col-sm-4 col-md-4', required: true, options: [
        { label: "Cedula de Ciudadania", value: "Cedula de Ciudadania" },
        { label: "NIT", value: "NIT" },
        { label: "Pasaporte", value: "Pasaporte" },
      ],
      tooltip: 'Seleccione el tipo de documento',
    },
    {
      label: 'Identificación', selector: "document_nro", type: 'input', typeInput: '', keyFilter: 'num', mask: "9999999999",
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
      responsive: 'col-12 col-sm-6 col-md-4', required: true, tooltip: 'Ingrese el correo electronico', blurEvent: true
    },
    {
      label: 'Celular', selector: "phone", type: 'inputmask', typeInput: '', keyFilter: '',
      responsive: 'col-12 col-sm-6 col-md-4', required: true, mask: "9999999999", tooltip: 'Ingrese el numero de celular (+57 COP)'
    },
    {
      label: 'Estado', selector: "state", type: 'togglebutton', typeInput: 'text', keyFilter: '',
      responsive: 'col-12 col-sm-6 col-md-4', required: true, tooltip: 'Activa o desactiva el estado que le daras al propietario'
    },
  ]);

  fieldsDocument: any[] = [
    {
      section: "Cedula",
      fields: [
        {
          label: 'Cedula Ciudadania', selector: "file", type: 'uploadfile', typeInput: '', keyFilter: '',
          responsive: 'col-12 col-sm-6 col-md-12', required: true, mask: "9999999999", tooltip: 'Ingrese el número de licencia'
        },
      ]
    },
    {
      section: 'RUT',
      fields: [
        {
          label: 'RUT', selector: "file", type: 'uploadfile', typeInput: '', keyFilter: '',
          responsive: 'col-12 col-sm-6 col-md-12', required: true, mask: "9999999999", tooltip: 'Sube el documento RUT'
        },
      ]
    },
  ]

  dataView: any = [
    {
      index: 1,
      selector: 'complete',
      selectors: [
        {
          name: 'Tipo de documento',
          selector: 'type_document',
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

  loadOwners(event: TableLazyLoadEvent) {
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
    this.ownerService.getAll(page, size, search).subscribe({
      next: (res: Response<Page<Owner>>) => {
        this.loading = false;
        const { data } = res;
        this.owners = data.content;
        this.totalRecords = data.total_elements;
      },
      error: (err: HttpErrorResponse) => {
        this.messageService.add({
          severity: 'error', summary: 'Los propietarios no fueron cargados', detail: "Error: " + err.name
        })
        this.loading = false
      },
    });
  }

  edit(clientId: number) {
    this.dialogEditComponent.open();
    if (clientId > 0) {
      this.ownerService.getById(clientId).subscribe({
        next: (res: Response<Owner>) => {
          const { data } = res;
          const { third_party_owner, ...rest } = data;

          const path = third_party_owner?.third_party_document
            .find((x: ThirdPartyDocument) => x.document_type === "AVATAR")?.url;

          this.pathAvatar.set(path ?? "");

          this.selectedTypeThirdParty.set(rest.id ?? 0);
          const flatClient = {
            ...rest,
            ...third_party_owner,
          };
          this.selectedOwner.set(flatClient);
          this.onEdit();
        }
      })
    }
  }

  view(clientId: number) {
    this.dialogViewComponent.open();
    if (clientId > 0) {
      this.ownerService.getById(clientId).subscribe({
        next: (res: Response<Owner>) => {
          const { data } = res;
          const { third_party_owner } = data;

          const path = third_party_owner?.third_party_document
            .find((x: ThirdPartyDocument) => x.document_type === "AVATAR")?.url;

          this.pathAvatar.set(path ?? "")

          this.dataToView.set(data);
          this.onView();
        }
      })
    }
  }

  delete(clientId: number) {
    this.confirmationService.confirm({
      message: '¿Estás seguro de que deseas eliminar este propietario?',
      header: 'Confirmar',
      icon: 'pi pi-exclamation-triangle',
      acceptLabel: 'Sí',
      rejectLabel: 'No',
      accept: () => {
        this.ownerService.delete(clientId).subscribe({
          next: () => {
            this.messageService.add({
              severity: 'success',
              summary: 'Propietario eliminado',
              detail: 'El propietario fue eliminado exitosamente.'
            });
            this.loadOwners(this.lastLazyLoadEvent);
          },
          error: (err: HttpErrorResponse) => {
            this.messageService.add({
              severity: 'error',
              summary: 'Error al eliminar',
              detail: 'No se pudo eliminar el propietario: ' + err.message
            });
          }
        });
      },
      reject: () => {
        return
      }
    });
  }

  upload(driverId: number) {
    this.dialogDocumentComponent.open();
    if (driverId > 0) {
      this.ownerService.getById(driverId).subscribe({
        next: (res: Response<Owner>) => {
          const { data } = res;
          const { third_party_owner, ...rest } = data;

          this.selectedTypeThirdParty.set(third_party_owner.id ?? 0);
          const flatDriver = third_party_owner.third_party_document;
          this.selectedOwnerByDocument.set(flatDriver);
          this.onUpload();
        }
      })
    }
  }

  open() {
    this.dialogAddComponent.open();
  }

  onEdit() {
    if (!this.selectedOwner) return;
    this.dialogEditComponent.open();
  }

  onView() {
    if (!this.dataToView) return;
    const { third_party_owner, ...rest } = this.dataToView();
    const flatClient = {
      ...rest,
      ...third_party_owner,
    };
    this.dataToView.set(flatClient);
    this.dialogViewComponent.open();
  }

  onDelete() {
    console.log("Delete command");
  }

  onUpload() {
    if (!this.selectedOwner) return;
    this.dialogDocumentComponent.open();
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
    const { id, state, ...thirdPartyData } = values;
    const newClient: Owner = {
      ...this.owner,
      id: null,
      state: state,
      third_party_owner: {
        ...this.owner.third_party_owner,
        ...thirdPartyData,
        state: state
      },
    }
    if (this.existThirdPartyId != 0) {
      newClient.third_party_owner.id = this.existThirdPartyId;
    }

    this.ownerService.save(newClient).subscribe({
      next: (res: Response<Owner>) => {
        this.messageService.add({
          severity: 'success', summary: 'Propietario guardado', detail: "El propietario fue guardado exitosamente!"
        });
        this.existThirdPartyId = 0;
        resetForm();
        closeDialog();
        this.loadOwners(this.lastLazyLoadEvent);
      },
      error: (err) => {
        this.messageService.add({
          severity: 'error', summary: 'Propietario no fue guardado', detail: "Error: " + err.error?.message || err.name
        })
        this.loading = false;
      }
    })
  }

  handleFormEditSubmit({ id, values, resetForm, closeDialog }:
    { id: number, values: any, resetForm: () => void, closeDialog: () => void }) {
    const { type_administrative, state, ...thirdPartyData } = values;
    const clientEdited: Owner = {
      ...this.owner,
      state: state,
      third_party_owner: {
        ...this.owner.third_party_owner,
        ...thirdPartyData,
        state: state
      },
    }
    this.ownerService.update(id, clientEdited).subscribe({
      next: (res: Response<Owner>) => {
        this.messageService.add({
          severity: 'success', summary: 'Propietario editado', detail: "El propietario fue editado exitosamente!"
        });
        resetForm();
        this.existThirdPartyId = 0;
        closeDialog();
        this.loadOwners(this.lastLazyLoadEvent);
      },
      error: (err) => {
        this.messageService.add({
          severity: 'error', summary: 'Propietario no fue editado', detail: "Error: " + err.error?.message || err.name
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
            if (exist?.data.owner != null) {
              this.messageService.add({
                severity: 'warn',
                summary: 'Documento existente',
                detail: `Ya existe un propietario con tipo ${typeDocument} y documento ${value.trim()}`
              });
              this.dialogAddComponent.form.get(selector)?.setErrors({ exists: true });
            }
            if (exist?.data?.owner == null) {
              this.messageService.add({
                severity: 'info',
                summary: 'Documento existente',
                detail: `Ya hay un tercero con tipo ${typeDocument} y documento ${value.trim()}, se leeran los valores`
              });
              const { id, owner, ...thirdPartyData } = exist.data;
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
              detail: `Ya existe un propietario con tipo ${typeDocument} y documento ${value.trim()}`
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

  handleDocumentSubmit(data: any) {
    const { value, section, id } = data;
    const formData = new FormData();
    formData.append('file', value.file);
    formData.append('type', section);
    if (value?.category_license) {
      formData.append('categoryLicense', value?.category_license);
    }
    if (value?.driving_license_number) {
      formData.append('drivingLicenseNumber', value?.driving_license_number);
    }
    if (value?.expiration_date) {
      formData.append('expirationDate', value?.expiration_date);
    }
    if (value?.consultation_date) {
      formData.append('consultationDate', value?.consultation_date);
    }
    if (value?.payment_period_date) {
      formData.append('paymentPeriodDate', value?.payment_period_date);
    }
    this.thirdPartyService.upload(id, formData).subscribe({
      next: (res => {
        if (res.success) {
          this.messageService.add({
            severity: 'success', summary: 'El documento fue actualizado', detail: "El documento fue subido exitosamente!"
          });
          this.loadOwners(this.lastLazyLoadEvent);
        }
      }),
      error: (err) => {
        this.messageService.add({
          severity: 'error', summary: 'Documento no fue subido', detail: "Error: " + err.name
        })
      }
    })
  }

  onExport() {
    this.dataTableComponent.exportToCSV();
  }
}
