import { HttpErrorResponse } from '@angular/common/http';
import { Component, signal, ViewChild } from '@angular/core';

import { MessageService, ConfirmationService, MenuItem } from 'primeng/api';
import { TableLazyLoadEvent } from 'primeng/table';

import { DocumentType } from '../../interfaces/enums/DocumentType';
import { Response } from '../../../../shared/models/response.interface';
import { DriverService } from '../driver.service';
import { Driver } from '../interfaces/driver.interfaces';
import { Page } from '../../../../shared/models/page.interface';
import { ThirdParty } from '../../interfaces/third-party.interfaces';
import { DatatableComponent } from '../../shared/components/datatable/datatable.component';
import { DialogAddComponent } from '../../shared/components/dialog/dialog-add/dialog-add.component';
import { DialogEditComponent } from '../../shared/components/dialog/dialog-edit/dialog-edit.component';
import { DialogViewComponent } from '../../shared/components/dialog/dialog-view/dialog-view.component';
import { ThirdPartyService } from '../../shared/services/third-party.service';
import { ThirdPartyDocument } from '../../interfaces/third-party-document.interfaces';
import { DialogDocumentComponent } from '../../shared/components/dialog/dialog-document/dialog-document.component';

@Component({
  selector: 'app-driver',
  standalone: false,
  templateUrl: './driver.component.html',
  styleUrl: './driver.component.scss'
})
export class DriverComponent {
  constructor(
    private driverService: DriverService,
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

  selectedDriver = signal<any | undefined>(undefined);

  selectedDriverByDocument = signal<ThirdPartyDocument[] | []>([]);

  selectedTypeThirdParty = signal<number>(0);

  existThirdPartyId: number = 0

  dataToView = signal<any>(null);

  pathAvatar = signal<string>("")

  drivers: Driver[] = new Array();
  totalRecords: number = 0;
  loading: boolean = false;

  driver: Driver = {
    id: null,
    state: false,
    third_party_driver: { id: 0 } as ThirdParty,
  };

  datatableField = signal<any[]>(
    [
      { name: "Perfil", valueFather: "third_party_driver", value: "complete", image: true },
      { name: "Identificación", valueFather: "third_party_driver", value: "document_nro" },
      { name: "Celular", valueFather: "third_party_driver", value: "phone" },
      { name: "Correo Electronico", valueFather: "third_party_driver", value: "email" },
      { name: "Estado", valueFather: "third_party_driver", value: "state" },
      { name: 'Documentos', valueFather: "third_party_driver", value: 'third_party_document', maxDocuments: 5}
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
      responsive: 'col-12 col-sm-8 col-md-4', required: true, tooltip: 'Ingrese el número de identificación', showField: () => this.selectedDocumentType !== 'NIT',
      blurEvent: true,
    },
    {
      label: '# NIT', selector: "document_nro", type: 'input', typeInput: 'text', keyFilter: 'num', mask: "999999999",
      responsive: 'col-10 col-sm-6 col-md-6', required: true, tooltip: 'Ingrese el número de identificación del NIT', showField: () => this.selectedDocumentType === 'NIT',
      blurEvent: true
    },
    {
      label: 'DV', selector: "verification_digit", type: 'input', typeInput: '', keyFilter: 'num', mask: "9",
      responsive: 'col-2 col-sm-2 col-md-2', required: true, tooltip: 'Ingrese el número de identificación del NIT', showField: () => this.selectedDocumentType === 'NIT'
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
      responsive: 'col-12 col-sm-6 col-md-4', required: true, mask: "9999999999", tooltip: 'Ingrese el número de celular (+57 COP)'
    },
    {
      label: 'Estado', selector: "state", type: 'togglebutton', typeInput: 'text', keyFilter: '',
      responsive: 'col-12 col-sm-6 col-md-4', required: true, tooltip: 'Activa o desactiva el estado que le daras al conductor'
    },
  ]);

  fieldsDocument: any[] = [
    {
      section: "Licencia de conduccion",
      fields: [
        {
          label: 'Categoria Licencia', selector: "category_license", type: 'select', typeInput: '',
          responsive: 'col-12 col-sm-6 col-md-6', required: true, defaultOptions: "Seleccione una Opcion", options: [
            { label: "A1", value: "A1" },
            { label: "A2", value: "A2" },
            { label: "B1", value: "B1" },
            { label: "B2", value: "B2" },
            { label: "B3", value: "B3" },
            { label: "C1", value: "C1" },
            { label: "C2", value: "C2" },
            { label: "C3", value: "C3" },
          ],
          tooltip: 'Seleccione la categoria de la licencia del conductor'
        },
        {
          label: 'N° Licencia', selector: "driving_license_number", type: 'input', typeInput: '', keyFilter: '',
          responsive: 'col-12 col-sm-6 col-md-6', required: true, mask: "9999999999", tooltip: 'Ingrese el número de licencia'
        },
        {
          label: "Fecha de Vigencia de la Licencia", selector: 'expiration_date', type: 'date', typeInput: '', responsive: "col-12 col-sm-12 col-md-12", required: true,
          tooltip: 'Ingrese la fecha de vigencia de la licencia',
          keyFilter: '',
        },
        {
          label: 'Documento Licencia', selector: "file", type: 'uploadfile', typeInput: '', keyFilter: '',
          responsive: 'col-12 col-sm-6 col-md-12', required: true, mask: "9999999999", tooltip: 'Ingrese el número de licencia'
        },
      ]
    },
    {
      section: 'Cedula',
      fields: [
        {
          label: 'Documento Cedula Ciudadania', selector: "file", type: 'uploadfile', typeInput: '', keyFilter: '',
          responsive: 'col-12 col-sm-6 col-md-12', required: true, mask: "9999999999", tooltip: 'Ingrese el número de licencia'
        },
      ]
    },
    {
      section: 'Hoja de vida',
      fields: [
        {
          label: 'Documento CV', selector: "file", type: 'uploadfile', typeInput: '', keyFilter: '',
          responsive: 'col-12 col-sm-6 col-md-12', required: true, mask: "9999999999", tooltip: 'Sube el documento CV'
        },
      ]
    },
    {
      section: 'SIMIT',
      fields: [
        {
          label: "Fecha de Consulta", selector: 'consultation_date', type: 'date', typeInput: '', responsive: "col-12 col-sm-12 col-md-12", required: true,
          tooltip: 'Ingrese la fecha de la consulta del SIMIT',
          keyFilter: '',
        },
        {
          label: 'Documento SIMIT', selector: "file", type: 'uploadfile', typeInput: '', keyFilter: '',
          responsive: 'col-12 col-sm-12 col-md-12', required: true, mask: "9999999999", tooltip: 'Sube el documento SIMIT'
        },
      ]
    },
    {
      section: 'Seguridad Social',
      fields: [
        {
          label: "Fecha de Periodo pagado", selector: 'payment_period_date', type: 'date', typeInput: '', responsive: "col-12 col-sm-12 col-md-12", required: true,
          tooltip: 'Ingrese la fecha de pago de la seguridad social',
          keyFilter: '',
        },
        {
          label: 'Documento Seguridad Social', selector: "file", type: 'uploadfile', typeInput: '', keyFilter: '',
          responsive: 'col-12 col-sm-12 col-md-12', required: true, mask: "9999999999", tooltip: 'Sube el documento Seguirdad Social'
        },
      ]
    }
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
          name: 'número de verificación',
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

  loadDrivers(event: TableLazyLoadEvent) {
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
    this.driverService.getAll(page, size, search).subscribe({
      next: (res: Response<Page<Driver>>) => {
        this.loading = false;
        const { data } = res;
        this.drivers = data.content;
        this.totalRecords = data.total_elements;
      },
      error: (err: HttpErrorResponse) => {
        this.messageService.add({
          severity: 'error', summary: 'Los conductores no fueron cargados', detail: "Error: " + err.name
        })
        this.loading = false
      },
    });
  }

  edit(driverId: number) {
    this.dialogEditComponent.open();
    if (driverId > 0) {
      this.driverService.getById(driverId).subscribe({
        next: (res: Response<Driver>) => {
          const { data } = res;
          const { third_party_driver, ...rest } = data;

          const path = third_party_driver?.third_party_document
            .find((x: ThirdPartyDocument) => x.document_type === "AVATAR")?.url;

          this.pathAvatar.set(path ?? "");

          this.selectedTypeThirdParty.set(rest.id ?? 0);
          const flatDriver = {
            ...rest,
            ...third_party_driver,
          };
          this.selectedDriver.set(flatDriver);
          this.onEdit();
        }
      })
    }
  }

  view(driverId: number) {
    this.dialogViewComponent.open();
    if (driverId > 0) {
      this.driverService.getById(driverId).subscribe({
        next: (res: Response<Driver>) => {
          const { data } = res;
          const { third_party_driver } = data;

          const path = third_party_driver?.third_party_document
            .find((x: ThirdPartyDocument) => x.document_type === "AVATAR")?.url;

          this.pathAvatar.set(path ?? "")

          this.dataToView.set(data);
          this.onView();
        }
      })
    }
  }

  delete(driverId: number) {
    this.confirmationService.confirm({
      message: '¿Estás seguro de que deseas eliminar este conductor?',
      header: 'Confirmar',
      icon: 'pi pi-exclamation-triangle',
      acceptLabel: 'Sí',
      rejectLabel: 'No',
      accept: () => {
        this.driverService.delete(driverId).subscribe({
          next: () => {
            this.messageService.add({
              severity: 'success',
              summary: 'Conductor eliminado',
              detail: 'El conductor fue eliminado exitosamente.'
            });
            this.loadDrivers(this.lastLazyLoadEvent);
          },
          error: (err: HttpErrorResponse) => {
            this.messageService.add({
              severity: 'error',
              summary: 'Error al eliminar',
              detail: 'No se pudo eliminar el conductor: ' + err.message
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
      this.driverService.getById(driverId).subscribe({
        next: (res: Response<Driver>) => {
          const { data } = res;
          const { third_party_driver, ...rest } = data;

          this.selectedTypeThirdParty.set(third_party_driver.id ?? 0);
          const flatDriver = third_party_driver.third_party_document;
          this.selectedDriverByDocument.set(flatDriver);
          this.onUpload();
        }
      })
    }
  }

  onAdd() {
    this.dialogAddComponent.open();
  }

  onEdit() {
    if (!this.selectedDriver) return;
    this.dialogEditComponent.open();
  }

  onView() {
    if (!this.dataToView) return;
    const { third_party_driver, ...rest } = this.dataToView();
    const flatDriver = {
      ...rest,
      ...third_party_driver,
    };
    this.dataToView.set(flatDriver);
    this.dialogViewComponent.open();
  }

  onDelete() {
    console.log("Delete command");
  }

  onUpload() {
    if (!this.selectedDriver) return;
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
    const newDriver: Driver = {
      ...this.driver,
      id: null,
      state: state,
      third_party_driver: {
        ...this.driver.third_party_driver,
        ...thirdPartyData,
        state: state
      },
    }
    if (this.existThirdPartyId != 0) {
      newDriver.third_party_driver.id = this.existThirdPartyId;
    }

    this.driverService.save(newDriver).subscribe({
      next: (res: Response<Driver>) => {
        this.messageService.add({
          severity: 'success', summary: 'Conductor guardado', detail: "El conductor fue guardado exitosamente!"
        });
        this.existThirdPartyId = 0;
        resetForm();
        closeDialog();
        this.loadDrivers(this.lastLazyLoadEvent);
      },
      error: (err) => {
        this.messageService.add({
          severity: 'error', summary: 'Conductor no fue guardado', detail: "Error: " + err.error?.message || err.name
        })
        this.loading = false;
      }
    })
  }

  handleFormEditSubmit({ id, values, resetForm, closeDialog }:
    { id: number, values: any, resetForm: () => void, closeDialog: () => void }) {
    const { state, ...thirdPartyData } = values;
    const driverEdited: Driver = {
      ...this.driver,
      state: state,
      third_party_driver: {
        ...this.driver.third_party_driver,
        ...thirdPartyData,
        state: state
      },
    }
    this.driverService.update(id, driverEdited).subscribe({
      next: (res: Response<Driver>) => {
        this.messageService.add({
          severity: 'success', summary: 'Conductor editado', detail: "El conductor fue editado exitosamente!"
        });
        resetForm();
        closeDialog();
        this.loadDrivers(this.lastLazyLoadEvent);
      },
      error: (err) => {
        this.messageService.add({
          severity: 'error', summary: 'Conductor no fue editado', detail: "Error: " + err.error?.message || err.name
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
            if (exist?.data.driver != null) {
              this.messageService.add({
                severity: 'warn',
                summary: 'Documento existente',
                detail: `Ya existe un conductor con tipo ${typeDocument} y documento ${value.trim()}`
              });
              this.dialogAddComponent.form.get(selector)?.setErrors({ exists: true });
            }
            if (exist?.data?.driver == null) {
              this.messageService.add({
                severity: 'info',
                summary: 'Documento existente',
                detail: `Ya hay un tercero con tipo ${typeDocument} y documento ${value.trim()}, se leeran los valores`
              });
              const { id, driver, ...thirdPartyData } = exist.data;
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
              detail: `Ya existe un conductor con tipo ${typeDocument} y documento ${value.trim()}`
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
          this.loadDrivers(this.lastLazyLoadEvent);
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
