import { Component, signal, ViewChild } from '@angular/core';
import { HttpErrorResponse } from '@angular/common/http';

import { MenuItem, MessageService, ConfirmationService } from 'primeng/api';
import { TableLazyLoadEvent } from 'primeng/table';

import { DocumentType } from '../../interfaces/enums/DocumentType';
import { Provider } from '../interfaces/provider.interface';
import { Response } from '../../../../shared/models/response.interface'
import { Page } from '../../../../shared/models/page.interface';
import { ThirdParty } from '../../interfaces/third-party.interfaces';

import { ProviderService } from '../provider.service';
import { DatatableComponent } from '../../shared/components/datatable/datatable.component';
import { DialogAddComponent } from '../../shared/components/dialog/dialog-add/dialog-add.component';
import { ThirdPartyService } from '../../shared/services/third-party.service';
import { DialogEditComponent } from '../../shared/components/dialog/dialog-edit/dialog-edit.component';
import { DialogViewComponent } from '../../shared/components/dialog/dialog-view/dialog-view.component';
import { TypeProvider } from '../interfaces/enums/TypeProvider';
import { ThirdPartyDocument } from '../../interfaces/third-party-document.interfaces';

@Component({
  selector: 'app-provider',
  standalone: false,
  templateUrl: './provider.component.html',
  styleUrl: './provider.component.scss'
})
export class ProviderComponent {
  constructor(
    private providerService: ProviderService,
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

  selectedProvider = signal<any | undefined>(undefined);

  selectedTypeThirdParty = signal<number | 0>(0);

  existThirdPartyId: number = 0

  dataToView = signal<any>(null);

  pathAvatar = signal<string>("")

  providers: Provider[] = new Array();
  totalRecords: number = 0;
  loading: boolean = false;

  provider: Provider = {
    id: 0,
    state: false,
    type_provider: '' as TypeProvider,
    third_party_provider: { id: 0 } as ThirdParty,
    vehiclesSet: undefined
  };

  datatableField = signal<any[]>(
    [
      { name: "Perfil", valueFather: "third_party_provider", value: "complete", image: true },
      { name: "Identificación", valueFather: "third_party_provider", value: "document_nro" },
      { name: "Celular", valueFather: "third_party_provider", value: "phone" },
      { name: "Correo Electronico", valueFather: "third_party_provider", value: "email" },
      { name: "Estado", valueFather: "third_party_provider", value: "state" },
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
      label: 'Tipo de Proveedor', selector: "type_provider", type: 'select', typeInput: '', responsive: 'col-12 col-sm-6 col-md-4', required: true, defaultOptions: "Seleccione una Opcion", options: [
        { label: "Afiliado", value: "AFFILIATE" },
        { label: "Convenio", value: "CONVENTION" },
        { label: "CDA", value: "CDA" },
        { label: "Mecanico", value: "MECHANIC" },
        { label: "Asegurador", value: "INSURATOR" },
      ],
      tooltip: 'Seleccione la categoria del proveedor'
    },
    {
      label: 'Celular', selector: "phone", type: 'inputmask', typeInput: '', keyFilter: '',
      responsive: 'col-12 col-sm-6 col-md-4', required: true, mask: "9999999999", tooltip: 'Ingrese el numero de celular (+57 COP)'
    },
    {
      label: 'Estado', selector: "state", type: 'togglebutton', typeInput: 'text', keyFilter: '',
      responsive: 'col-12 col-sm-6 col-md-4', required: true, tooltip: 'Activa o desactiva el estado que le daras al proveedor'
    },
  ]);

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

  loadClients(event: TableLazyLoadEvent) {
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
    this.providerService.getAll(page, size, search).subscribe({
      next: (res: Response<Page<Provider>>) => {
        this.loading = false;
        const { data } = res;
        this.providers = data.content;
        this.totalRecords = data.total_elements;


      },
      error: (err: HttpErrorResponse) => {
        this.messageService.add({
          severity: 'error', summary: 'Los proveedores no fueron cargados', detail: "Error: " + err.name
        })
        this.loading = false
      },
    });
  }

  edit(providerId: number) {
    this.dialogEditComponent.open();
    if (providerId > 0) {
      this.providerService.getById(providerId).subscribe({
        next: (res: Response<Provider>) => {
          const { data } = res;
          const { third_party_provider, ...rest } = data;

          const path = third_party_provider?.third_party_document
            .find((x: ThirdPartyDocument) => x.document_type === "AVATAR")?.url;

          this.pathAvatar.set(path ?? "")

          this.selectedTypeThirdParty.set(rest.id ?? 0);
          const flatClient = {
            ...rest,
            ...third_party_provider,
          };
          this.selectedProvider.set(flatClient);
          this.onEdit();
        }
      })
    }
  }

  view(providerId: number) {
    this.dialogViewComponent.open();
    if (providerId > 0) {
      this.providerService.getById(providerId).subscribe({
        next: (res: Response<Provider>) => {
          const { data } = res;
          const { third_party_provider } = data;

          const path = third_party_provider?.third_party_document
            .find((x: ThirdPartyDocument) => x.document_type === "AVATAR")?.url;

          this.pathAvatar.set(path ?? "")

          this.dataToView.set(data);
          this.onView();
        }
      })
    }
  }

  delete(providerId: number) {
    this.confirmationService.confirm({
      message: '¿Estás seguro de que deseas eliminar este proveedor?',
      header: 'Confirmar',
      icon: 'pi pi-exclamation-triangle',
      acceptLabel: 'Sí',
      rejectLabel: 'No',
      accept: () => {
        this.providerService.delete(providerId).subscribe({
          next: () => {
            this.messageService.add({
              severity: 'success',
              summary: 'Proveedor eliminado',
              detail: 'El proveedor fue eliminado exitosamente.'
            });
            this.loadClients(this.lastLazyLoadEvent);
          },
          error: (err: HttpErrorResponse) => {
            this.messageService.add({
              severity: 'error',
              summary: 'Error al eliminar',
              detail: 'No se pudo eliminar el proveedor: ' + err.message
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
    if (!this.selectedProvider) return;
    this.dialogEditComponent.open();
  }

  onView() {
    if (!this.dataToView) return;
    const { third_party_provider, ...rest } = this.dataToView();
    const flatClient = {
      ...rest,
      ...third_party_provider,
    };
    this.dataToView.set(flatClient);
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
    const { type_provider, state, ...thirdPartyData } = values;
    const newClient: Provider = {
      ...this.provider,
      id: null,
      state: state,
      type_provider: type_provider,
      third_party_provider: {
        ...this.provider.third_party_provider,
        ...thirdPartyData,
        state: state
      },
    }
    if (this.existThirdPartyId != 0) {
      newClient.third_party_provider.id = this.existThirdPartyId;
    }

    this.providerService.save(newClient).subscribe({
      next: (res: Response<Provider>) => {
        this.messageService.add({
          severity: 'success', summary: 'Proveedor guardado', detail: "El proveedor fue guardado exitosamente!"
        });
        this.existThirdPartyId = 0;
        resetForm();
        closeDialog();
        this.loadClients(this.lastLazyLoadEvent);
      },
      error: (err) => {
        this.messageService.add({
          severity: 'error', summary: 'Proveedor no fue guardado', detail: "Error: " + err.name
        })
        this.loading = false;
      }
    })
  }

  handleFormEditSubmit({ id, values, resetForm, closeDialog }:
    { id: number, values: any, resetForm: () => void, closeDialog: () => void }) {
    const { type_provider, state, ...thirdPartyData } = values;
    const providerEdited: Provider = {
      ...this.provider,
      state: state,
      type_provider: type_provider,
      third_party_provider: {
        ...this.provider.third_party_provider,
        ...thirdPartyData,
        state: state
      },
    }
    this.providerService.update(id, providerEdited).subscribe({
      next: (res: Response<Provider>) => {
        this.messageService.add({
          severity: 'success', summary: 'Proveedor editado', detail: "El proveedor fue editado exitosamente!"
        });
        resetForm();
        closeDialog();
        this.loadClients(this.lastLazyLoadEvent);
      },
      error: (err) => {
        this.messageService.add({
          severity: 'error', summary: 'Proveedor no fue editado', detail: "Error: " + err.error?.message || err.name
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
            if (exist?.data?.provider != null) {
              this.messageService.add({
                severity: 'warn',
                summary: 'Documento existente',
                detail: `Ya existe un proveedor con tipo ${typeDocument} y documento ${value.trim()}`
              });
              this.dialogAddComponent.form.get(selector)?.setErrors({ exists: true });
            }
            if (exist?.data?.provider == null) {
              this.messageService.add({
                severity: 'info',
                summary: 'Documento existente',
                detail: `Ya hay un tercero con tipo ${typeDocument} y documento ${value.trim()}, se leeran los valores`
              });
              const { id, client, ... thirdPartyData } = exist.data;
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
              detail: `Ya existe un proveedor con tipo ${typeDocument} y documento ${value.trim()}`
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
