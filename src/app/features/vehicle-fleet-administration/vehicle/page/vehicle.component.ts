import { Component, signal, ViewChild } from '@angular/core';
import { TableLazyLoadEvent } from 'primeng/table';

import { Response } from '../../../../shared/models/response.interface';
import { Page } from '../../../../shared/models/page.interface';
import { Vehicle } from '../interfaces/vehicle.interfaces';
import { VehicleService } from '../vehicle.service';
import { PaginatorState } from 'primeng/paginator';

import { DialogAddStepperComponent } from '../../shared/components/dialog-add-stepper/dialog-add-stepper.component';
import { StepperSection } from '../../interfaces/fields-stepper.interfaces';
import { MessageService } from 'primeng/api';
import { ThirdPartyService } from '../../../third-party/shared/services/third-party.service';
import { ThirdParty } from '../../../third-party/interfaces/third-party.interfaces';
import { DialogEditStepperComponent } from '../../shared/components/dialog-edit-stepper/dialog-edit-stepper.component';
import { Owner } from '../../../third-party/owner/interfaces/owner.interface';
import { Administrative } from '../../../third-party/administrative/interfaces/administrative.interface';
import { Provider } from '../../../third-party/provider/interfaces/provider.interface';
import { VehicleModule } from '../vehicle.module';
import { DialogDocumentComponent } from '../../shared/components/dialog-document/dialog-document.component';
import { CategoryItem } from '../../../../shared/models/category-item.interface';
import { VehicleDocumentType } from '../interfaces/enums/VehicleDocumentType';

@Component({
  selector: 'app-vehicle',
  standalone: false,
  templateUrl: './vehicle.component.html',
  styleUrl: './vehicle.component.scss'
})
export class VehicleComponent {

  @ViewChild(DialogAddStepperComponent) dialogAddStepperComponent!: DialogAddStepperComponent;

  @ViewChild(DialogEditStepperComponent) dialogEditStepperComponent!: DialogEditStepperComponent;

  @ViewChild(DialogDocumentComponent) dialogDocumentComponent!: DialogDocumentComponent;

  fieldStepper: StepperSection[] = [
    {
      stepper: "Básico",
      numberStepper: 1,
      forms: [
        {
          title: "Información General",
          icon: "pi pi-car",
          fields: [
            {
              label: "Móvil", selector: 'movil', type: 'input', typeInput: 'text', responsive: "col-12 col-sm-4 col-md-4", required: true,
              tooltip: 'Ingrese el numero de movil',
              keyFilter: 'int'
            },
            {
              label: "Placa", selector: 'plate', type: 'input', typeInput: 'text', responsive: "col-12 col-sm-4 col-md-4", required: true,
              tooltip: 'Ingrese la placa del vehiculo',
              keyFilter: ''
            },
            {
              label: "Marca", selector: 'brand', type: 'input', typeInput: 'text', responsive: "col-12 col-sm-4 col-md-4", required: true,
              tooltip: 'Ingrese la placa del vehiculo',
              keyFilter: ''
            },
            {
              label: "Línea", selector: 'line', type: 'input', typeInput: 'text', responsive: "col-12 col-sm-4 col-md-4", required: true,
              tooltip: 'Ingrese la linea del vehiculo',
              keyFilter: ''
            },
            {
              label: "Modelo", selector: 'model', type: 'input', typeInput: 'text', responsive: "col-12 col-sm-4 col-md-4", required: true,
              tooltip: 'Ingrese el modelo del vehiculo',
              keyFilter: 'int'
            },
            {
              label: "Color", selector: 'color', type: 'input', typeInput: 'text', responsive: "col-12 col-sm-4 col-md-4", required: true,
              tooltip: 'Ingrese el color del vehiculo',
              keyFilter: ''
            },
          ]
        },
        {
          title: 'Kilometraje y Fechas',
          icon: 'pi pi-sliders-h',
          fields: [
            {
              label: "Kilometraje", selector: 'mileage', type: 'input', typeInput: '', keyFilter: 'num', responsive: "col-12 col-sm-4 col-md-6", required: true,
              tooltip: 'Ingrese el kilometraje del vehiculo'
            },
            {
              label: "Fecha de Kilometraje", selector: 'date_mileage', type: 'date', typeInput: '', responsive: "col-12 col-sm-4 col-md-6", required: true,
              tooltip: 'Ingrese la fecha del kilometraje con la que ingresa',
              keyFilter: '',
            },
          ]
        }
      ]
    },
    {
      stepper: 'Técnico',
      numberStepper: 2,
      forms: [
        {
          title: 'Especificaciones Técnicas',
          icon: 'pi pi-cog',
          fields: [
            {
              label: "Cilindraje", selector: 'cylinder', type: 'input', typeInput: 'text', responsive: "col-12 col-sm-4 col-md-4", required: true,
              tooltip: 'Ingrese el cilindraje del vehiculo',
              keyFilter: 'int'
            },
            {
              label: "Tipo de Motor", selector: 'engine_type', type: 'input', typeInput: 'text', responsive: "col-12 col-sm-4 col-md-4", required: true,
              tooltip: 'Ingrese el tipo de motor del vehiculo',
              keyFilter: 'alpha'
            },
            {
              label: "Pasajeros", selector: 'passengers', type: 'input', typeInput: 'text', responsive: "col-12 col-sm-4 col-md-4", required: true,
              tooltip: 'Ingrese la capacidad de pasajeros',
              keyFilter: 'int'
            },
            {
              label: "Servicio", selector: 'service', type: 'input', typeInput: 'text', responsive: "col-12 col-sm-4 col-md-4", required: true,
              tooltip: 'Ingrese el tipo servicio del vehiculo',
              keyFilter: ''
            },
            {
              label: "Clase de Vehículo", selector: 'vehicle_class', type: 'input', typeInput: 'text', responsive: "col-12 col-sm-4 col-md-4", required: true,
              tooltip: 'Ingrese la clase del vehiculo',
              keyFilter: ''
            },
            {
              label: "Tipo de Carrocería", selector: 'body_type', type: 'input', typeInput: 'text', responsive: "col-12 col-sm-4 col-md-4", required: true,
              tooltip: 'Ingrese el tipo de carrocería del vehiculo',
              keyFilter: ''
            },
          ]
        },
        {
          title: 'Números de identificación',
          icon: 'pi pi-id-card',
          fields: [
            {
              label: 'Número de Moto', selector: "number_motor", type: 'input', typeInput: 'text', keyFilter: '',
              responsive: 'col-12 col-sm-6 col-md-6', required: true, tooltip: 'Ingrese el numero de motor del vehiculo'
            },
            {
              label: 'Número de Chasis', selector: "number_chasis", type: 'input', typeInput: 'text', keyFilter: '',
              responsive: 'col-12 col-sm-6 col-md-6', required: true, tooltip: 'Ingrese el numero de chasis del vehiculo'
            },
          ]
        }
      ]
    },
    {
      stepper: 'Personal',
      numberStepper: 3,
      forms: [
        {
          title: 'Propietario',
          icon: 'pi pi-user',
          fields: [
            {
              label: 'Seleccione Propietario', selector: "owner", type: 'select', typeInput: '', responsive: 'col-12 col-sm-12 col-md-12', required: true, options: [{ label: 'Seleccione Propietario', value: 0 }],
              tooltip: 'Seleccione el propietario del vehiculo',
              keyFilter: ''
            },
          ]
        },
        {
          title: 'Administrativo',
          icon: 'pi pi-building',
          fields: [
            {
              label: 'Seleccione Administrativo', selector: "administrative", type: 'select', typeInput: '', responsive: 'col-12 col-sm-12 col-md-12', required: true, options: [{ label: 'Seleccione Administrativo', value: 0 }],
              tooltip: 'Seleccione el administrador del vehiculo',
              keyFilter: ''
            },
          ]
        },
        {
          title: 'Proveedor',
          icon: 'pi pi-truck',
          fields: [
            {
              label: 'Seleccione Proveedor', selector: "provider", type: 'select', typeInput: '', responsive: 'col-12 col-sm-12 col-md-12', required: true, options: [{ label: 'Seleccione Proveedor', value: 0 }],
              tooltip: 'Seleccione el proveedor del vehiculo',
              keyFilter: ''
            },
          ]
        },
      ]
    },
    {
      stepper: 'Conductores',
      numberStepper: 4,
      forms: [
        {
          title: 'Conductores Asignados',
          icon: 'pi pi-user',
          fields: [
            {
              label: 'Conductores', selector: "vehicles_drivers", type: 'multiselect', typeInput: '', display: 'chip', selectionLimit: 3,
              responsive: 'col-12 col-sm-12 col-md-12', required: true, options: [{ label: 'Seleccione Conductor', value: 0 }],
              tooltip: 'Seleccione el Conductor #1 del vehiculo',
              keyFilter: ''
            },
          ]
        }
      ]
    }
  ];

  vehicles: Vehicle[] = [];

  vehicle: Vehicle = {
    id: null,
    state: false,
    movil: '',
    plate: '',
    mileage: 0,
    brand: '',
    line: '',
    model: '',
    cylinder: '',
    color: '',
    service: '',
    vehicle_class: '',
    body_type: '',
    engine_type: '',
    passengers: '',
    number_motor: '',
    number_chasis: '',
    date_mileage: new Date(),
    owner: { id: 0 } as Owner,
    administrative: { id: 0 } as Administrative,
    provider: { id: 0 } as Provider,
    vehicles_drivers: []
  }

  documentsRequired: string[] = [
    "TRANSIT_LICENSE",
    "OPERATION_CARD",
    "SOAT",
    "POLICY_RCC_AND_RCE",
    "TECHNOMECHANICS",
    "PREVENT",
  ]

  categories: CategoryItem[] = [
    {
      icon: 'pi pi-image', color: 'bg-blue', label: 'Perfil Vehicular', value: 'IMAGE', fields: []
    },
    {
      icon: 'pi pi-id-card',
      color: 'bg-blue', label: 'Licencia de Transito', value: 'TRANSIT_LICENSE', required: true, fields: [
        { label: 'Fecha de Expedición', selector: 'expedition_date', type: 'date', responsive: 'col-12 col-sm-12 col-md-12', required: true, tooltip: 'Ingrese la fecha de expedición de la tarjeta de propiedad' },
      ]
    },
    {
      icon: 'pi pi-id-card', color: 'bg-green', label: 'Tarjeta de Operacion', value: 'OPERATION_CARD', required: true, fields: [
        { label: 'N° Tarjeta', selector: 'operation_card_nro', type: 'input', responsive: 'col-12 col-sm-6 col-md-6', required: true, tooltip: 'Ingrese el número de la tarjeta de operación' },
        { label: 'Fecha de Expedición', selector: 'expedition_date', type: 'date', responsive: 'col-12 col-sm-6 col-md-6', required: true, tooltip: 'Ingrese la fecha de expedición de la tarjeta de operación' },
        { label: 'Fecha Inicio', selector: 'effective_start_date', type: 'date', responsive: 'col-12 col-sm-6 col-md-6', required: true, tooltip: 'Ingrese la fecha de inicio de vigencia de la tarjeta de operación' },
        { label: 'Fecha Fin', selector: 'effective_end_date', type: 'date', responsive: 'col-12 col-sm-6 col-md-6', required: true, tooltip: 'Ingrese la fecha de fin de vigencia de la tarjeta de operación' }
      ]
    },
    {
      icon: 'pi pi-shield', color: 'bg-purple', label: 'SOAT', value: 'SOAT', required: true, fields: [
        { label: 'Fecha de Vencimiento', selector: 'date_all_documents', type: 'date', responsive: 'col-12 col-sm-12 col-md-12', required: true, tooltip: 'Ingrese la fecha vencimiento del SOAT' },
      ]
    },
    {
      icon: 'pi pi-shield', color: 'bg-orange', label: 'Polizas RCC y RCE', value: 'POLICY_RCC_AND_RCE', required: true, fields: [
        { label: 'Fecha', selector: 'date_all_documents', type: 'date', responsive: 'col-12 col-sm-12 col-md-12', required: true, tooltip: 'Ingrese la fecha de las pólizas RCC y RCE' },
      ]
    },
    {
      icon: 'pi pi-car', color: 'bg-blue', label: 'Certificado Tecnomecanica', value: 'TECHNOMECHANICS', required: true, fields: [
        { label: 'Fecha de Vencimiento', selector: 'date_all_documents', type: 'date', responsive: 'col-12 col-sm-12 col-md-12', required: true, tooltip: 'Ingrese la fecha de vencimiento de la tecnomecánica' },
      ]
    },
    {
      icon: 'pi pi-shield', color: 'bg-green', label: 'FUR Tecnomecanica', value: 'FUR_TECHNOMECHANICS', required: false, fields: [
        { label: 'Fecha de Vencimiento', selector: 'date_all_documents', type: 'date', view: 'month', responsive: 'col-12 col-sm-12 col-md-12', required: true, tooltip: 'Ingrese la fecha de vencimiento del FUR' },
      ]
    },
    {
      icon: 'pi pi-file', color: 'bg-purple', label: 'Resumen RUNT', value: 'RUNT', required: false, fields: [
        { label: 'Fecha de Consulta', selector: 'date_all_documents', type: 'date', responsive: 'col-12 col-sm-12 col-md-12', required: true, tooltip: 'Ingrese la fecha de consulta del RUNT' }
      ]
    },
    {
      icon: 'pi pi-file', color: 'bg-orange', label: 'Certificado Preventiva', required: true, value: 'PREVENT', fields: [
        { label: 'Fecha de Vencimiento', selector: 'date_all_documents', type: 'date', view: 'month', responsive: 'col-12 col-sm-12 col-md-12', required: true, tooltip: 'Ingrese la fecha de vencimiento de la preventiva' }
      ]
    },
    {
      icon: 'pi pi-shield', color: 'bg-green', label: 'FUR Preventiva', value: 'FUR_PREVENT', required: false, fields: [
        { label: 'Fecha de Vencimiento', selector: 'date_all_documents', type: 'date', view: 'month', responsive: 'col-12 col-sm-12 col-md-12', required: true, tooltip: 'Ingrese la fecha de vencimiento del FUR' },
      ]
    },
    {
      icon: 'pi pi-file', color: 'bg-green', label: 'SIMIT', value: 'SIMIT', required: false, fields: [
        { label: 'Fecha de Consulta', selector: 'date_all_documents', type: 'date', view: 'month', responsive: 'col-12 col-sm-12 col-md-12', required: true, tooltip: 'Ingrese la fecha de consulta del SIMIT' }
      ]
    },
    {
      icon: 'pi pi-map-marker', color: 'bg-purple', label: 'GPS', value: 'GPS', required: false, fields: [
        { label: 'Fecha de Vigencia', selector: 'date_all_documents', type: 'date', view: 'month', responsive: 'col-12 col-sm-12 col-md-12', required: true, tooltip: 'Ingrese la fecha de vigencia del GPS', }
      ]
    },
    {
      icon: 'pi pi-file', color: 'bg-blue', label: 'Poliza Todo Riesgo', value: 'ALL_RISK', required: false, fields: [
        { label: 'Fecha de consulta', selector: 'date_all_documents', type: 'date', view: 'month', responsive: 'col-12 col-sm-12 col-md-12', required: true, tooltip: 'Ingrese la fecha de consulta del Todo Riesgo' }
      ]
    },
  ];

  selectedEditVehicle = signal<any | undefined>(undefined);

  selectedDocumentVehicle = signal<any | undefined>(undefined);

  selectedVehicle: Vehicle | null = null;

  page: number = 0;

  size: number = 6;

  searchText: string = '';

  totalRecords: number = 0;

  numberDocuments: number = 13;

  constructor(
    private vehicleService: VehicleService,
    private messageService: MessageService,
    private thirdPartyService: ThirdPartyService
  ) { }

  ngOnInit(): void {
    this.loadVehicles();
  }

  loadVehicles() {
    this.vehicleService.getAll(this.page, this.size, this.searchText).subscribe({
      next: (res: Response<Page<Vehicle>>) => {
        const { data } = res;
        this.vehicles = data.content;
        this.totalRecords = data.total_elements;
      },
      error: (err) => {
        this.messageService.add({
          severity: 'error',
          summary: 'Error al cargar vehículos',
          detail: err.message || err.name
        });
      }
    });
  }


  onVehicleSelected(vehicle: Vehicle) {
    this.selectedVehicle = vehicle;
  }

  isVehicleSelected(vehicle: Vehicle): boolean {
    return this.selectedVehicle?.plate === vehicle.plate;
  }

  onPageChange(event: PaginatorState) {
    this.page = event.page ?? 0;
    this.size = event.rows ?? 6;
    this.loadVehicles();
  }

  searchData({ page, size, search }:
    { page: number, size: number, search: string }) {

    this.page = page;
    this.size = size;
    this.searchText = search;
    this.loadVehicles();

  }

  async open() {
    await this.getThirdParties("owner", "", 2, 0);
    await this.getThirdParties("administrative", "ADMINISTRATOR", 2, 1);
    await this.getThirdParties("provider", "CONVENTION", 2, 2);
    await this.getThirdParties("driver", "", 3, 0);
    this.dialogAddStepperComponent.open();
    // await this.getThirdParties("driver", "")
  }

  edit(vehicleId: number) {
    if (vehicleId > 0) {
      this.vehicleService.getById(vehicleId).subscribe({
        next: (res: Response<Vehicle>) => {
          const { data } = res
          this.selectedEditVehicle.set(data);
          this.onEdit();
        }
      })
    }
  }

  upload(vehicleId: number) {
    if (vehicleId > 0) {
      this.vehicleService.getById(vehicleId).subscribe({
        next: (res: Response<Vehicle>) => {
          const { data } = res
          this.selectedDocumentVehicle.set(data);
          this.onUpload();
        }
      })
    }
  }

  async onEdit() {
    if (!this.selectedVehicle) return;
    await this.getThirdParties("owner", "", 2, 0);
    await this.getThirdParties("administrative", "ADMINISTRATOR", 2, 1);
    await this.getThirdParties("provider", "CONVENTION", 2, 2);
    await this.getThirdParties("driver", "", 3, 0);
    this.dialogEditStepperComponent.open();
  }

  onUpload() {
    this.dialogDocumentComponent.open();
  }

  async getThirdParties(typeThirdParty: string, category: string, stepper: number, iFields: number) {
    this.thirdPartyService.getList(typeThirdParty, category).subscribe({
      next: (res: Response<ThirdParty[]>) => {
        if (res.success && res.data?.length) {
          const mappedOptions = res.data.map(element => ({
            label: element.business_name
              ? `${element.document_nro} - ${element.business_name}`
              : `${element.document_nro} - ${element.first_name} ${element?.second_name || ''} ${element.last_name} ${element?.second_last_name || ''}`,
            value: element.id
          }));

          const fields = this.fieldStepper[stepper]?.forms[iFields]?.fields;

          if (fields && fields[0]) {
            // Evita duplicados y sobreescribe de forma segura
            const newOptions: { label: string; value: number }[] = [
              { label: 'Seleccione Propietario', value: 0 },
              ...mappedOptions
            ];

            // Sobrescribe las opciones sin romper el tipado
            fields[0].options = newOptions as any;
          }
        }
      },
      error: (err) => {
        this.messageService.add({
          severity: 'error',
          summary: 'Error al cargar propietarios',
          detail: `Error: ${err.message || err.name}`
        });
      },
    });
  }

  handleFormSubmit({ values, resetForm, closeDialog }:
    { values: any, resetForm: () => void, closeDialog(): () => void }) {

    const drivers = values.vehicles_drivers.map((id: number) => {
      return { id: id }
    });

    const { vehicles_drivers, ...rest } = values;
    const newVehicle: Vehicle = {
      ...rest,
      vehicles_drivers: drivers
    };

    this.vehicleService.save(newVehicle).subscribe({
      next: (res: Response<Vehicle>) => {
        this.messageService.add({
          severity: 'success', summary: 'Vehiculo guardado', detail: "El Vehiculo fue guardado exitosamente!"
        });
        // this.loading = false;
        resetForm();
        closeDialog();
        this.loadVehicles();
      },
      error: (err) => {
        this.messageService.add({
          severity: 'error', summary: 'Vehiculo no fue guardado', detail: "Error: " + err.error?.message || err.name
        })
        // this.loading = false;
      }
    })
  }

  handleFormEditSubmit({ id, values, resetForm, closeDialog }:
    { id: number, values: any, resetForm: () => void, closeDialog(): () => void }) {

    const drivers = values.vehicles_drivers.map((id: number) => {
      return { id: id }
    });

    const { vehicles_drivers, ...rest } = values;
    const newVehicle: Vehicle = {
      ...rest,
      vehicles_drivers: drivers
    };

    this.vehicleService.update(id, newVehicle).subscribe({
      next: (res: Response<Vehicle>) => {
        this.messageService.add({
          severity: 'success', summary: 'Vehiculo actualizado', detail: "El vehiculo fue actualizado exitosamente!"
        });
        // this.loading = false;
        resetForm();
        closeDialog();
        this.loadVehicles();
      },
      error: (err) => {
        this.messageService.add({
          severity: 'error', summary: 'Vehiculo no fue actualizado', detail: "Error: " + err.error?.message || err.name
        })
        // this.loading = false;
      }
    })
  }

  handleDocumentFormSubmit({ id, formData, closeDialog }: { id: number, formData: FormData, closeDialog(): () => void }) {
    //Sube los documentos del vehiculo al backend
    this.vehicleService.upload(id, formData).subscribe({
      next: (res: Response<any>) => {
        if (res.success) {
          this.messageService.add({
            severity: 'success', summary: 'El documento fue actualizado', detail: "El documento fue subido exitosamente!"
          });
          this.loadVehicles();
        }
      },
      error: (err) => {
        this.messageService.add({
          severity: 'error', summary: 'Documento no fue subido', detail: "Error: " + err.name
        })
      }
    })
    closeDialog();
  }

  handleDocumentDelete({ id, closeDialog }: { id: number, closeDialog(): () => void }) {
    this.vehicleService.deleteFile(id).subscribe({
      next: (res: Response<any>) => {
        if (res.success) {
          this.messageService.add({
            severity: 'success', summary: 'Archivo Eliminado', detail: "El documento o imagen fue eliminado correctamente!"
          });
          this.loadVehicles();
        }
      },
      error: (err) => {
        this.messageService.add({
          severity: 'error', summary: 'Archivo no fue eliminado', detail: "Error: " + err.name
        })
      }
    })
    closeDialog();
  }
}
