import React, { useEffect } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { Button, Col, Row } from 'reactstrap';
import { ValidatedField, ValidatedForm } from 'react-jhipster';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';

import { useAppDispatch, useAppSelector } from 'app/config/store';

import { createEntity, getEntity, reset, updateEntity } from './medicines.reducer';

export const MedicinesUpdate = () => {
  const dispatch = useAppDispatch();

  const navigate = useNavigate();

  const { id } = useParams<'id'>();
  const isNew = id === undefined;

  const medicinesEntity = useAppSelector(state => state.medicines.entity);
  const loading = useAppSelector(state => state.medicines.loading);
  const updating = useAppSelector(state => state.medicines.updating);
  const updateSuccess = useAppSelector(state => state.medicines.updateSuccess);

  const handleClose = () => {
    navigate('/medicines');
  };

  useEffect(() => {
    if (isNew) {
      dispatch(reset());
    } else {
      dispatch(getEntity(id));
    }
  }, []);

  useEffect(() => {
    if (updateSuccess) {
      handleClose();
    }
  }, [updateSuccess]);

  const saveEntity = values => {
    if (values.id !== undefined && typeof values.id !== 'number') {
      values.id = Number(values.id);
    }
    if (values.price !== undefined && typeof values.price !== 'number') {
      values.price = Number(values.price);
    }
    if (values.stock !== undefined && typeof values.stock !== 'number') {
      values.stock = Number(values.stock);
    }

    const entity = {
      ...medicinesEntity,
      ...values,
    };

    if (isNew) {
      dispatch(createEntity(entity));
    } else {
      dispatch(updateEntity(entity));
    }
  };

  const defaultValues = () =>
    isNew
      ? {}
      : {
          ...medicinesEntity,
        };

  return (
    <div>
      <Row className="justify-content-center">
        <Col md="8">
          <h2 id="pharmacyApp.medicines.home.createOrEditLabel" data-cy="MedicinesCreateUpdateHeading">
            Create or edit a Medicines
          </h2>
        </Col>
      </Row>
      <Row className="justify-content-center">
        <Col md="8">
          {loading ? (
            <p>Loading...</p>
          ) : (
            <ValidatedForm defaultValues={defaultValues()} onSubmit={saveEntity}>
              {!isNew ? <ValidatedField name="id" required readOnly id="medicines-id" label="ID" validate={{ required: true }} /> : null}
              <ValidatedField label="Name" id="medicines-name" name="name" data-cy="name" type="text" />
              <ValidatedField label="Manufacturer" id="medicines-manufacturer" name="manufacturer" data-cy="manufacturer" type="text" />
              <ValidatedField label="Category" id="medicines-category" name="category" data-cy="category" type="text" />
              <ValidatedField label="Price" id="medicines-price" name="price" data-cy="price" type="text" />
              <ValidatedField label="Stock" id="medicines-stock" name="stock" data-cy="stock" type="text" />
              <Button tag={Link} id="cancel-save" data-cy="entityCreateCancelButton" to="/medicines" replace color="info">
                <FontAwesomeIcon icon="arrow-left" />
                &nbsp;
                <span className="d-none d-md-inline">Back</span>
              </Button>
              &nbsp;
              <Button color="primary" id="save-entity" data-cy="entityCreateSaveButton" type="submit" disabled={updating}>
                <FontAwesomeIcon icon="save" />
                &nbsp; Save
              </Button>
            </ValidatedForm>
          )}
        </Col>
      </Row>
    </div>
  );
};

export default MedicinesUpdate;
